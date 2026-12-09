import express from 'express'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { isIP } from 'node:net'
import { ZodError } from 'zod'
import { existsSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { env, query, pool, describeDatabaseError } from './db.js'
import { auth } from './auth.js'
import routes from './routes.js'
import googleWorkspace from './googleWorkspace.js'
import operations,{locate,attendanceContext} from './operations.js'
import { applyAttendanceRuntimeIpc } from './attendanceRuntime.js'
import workforce, {startWorkforceJobs} from './workforce/routes.js'
import {callbacks} from './workforce/providers.js'
import { restoreWorkforceWhatsAppSessions, shutdownWhatsAppSessions, getSessionStatus } from './workforce/whatsappWeb.js'
import { registerWhatsAppBuyerListeners } from './whatsappRecovery.js'
import { startJobs } from './jobs.js'
import { ingestWebhookEvent, verifyAndRecordCallback, getReceiptStatusByToken } from './razorpay.js'

export function classifyServerFailure(error) {
  switch (error.code) {
    case 'ECONNREFUSED':
    case 'ECONNRESET':
    case 'ETIMEDOUT':
    case 'PROTOCOL_CONNECTION_LOST':
    case 'ER_CON_COUNT_ERROR':
      return ['DATABASE_UNAVAILABLE', 'Request failed. Check the database connection.']
    case 'ER_PARSE_ERROR':
    case 'ER_NOT_SUPPORTED_YET':
    case 'ER_BAD_FIELD_ERROR':
    case 'ER_NO_SUCH_TABLE':
      return ['DATABASE_QUERY_ERROR', 'A database query could not be completed. Contact support with the reference.']
    default:
      return ['INTERNAL_ERROR', 'The request could not be completed. Try again or contact support with the reference.']
  }
}
export function getTrustedProxyConfig(value = env.TRUST_PROXY) {
  const entries = String(value || 'loopback').split(',').map((part) => part.trim()).filter(Boolean)
  if (!entries.length) throw new Error('TRUST_PROXY must contain loopback or explicit proxy IP/CIDR entries.')
  for (const entry of entries) {
    if (entry === 'loopback') continue
    if (entry.includes('/')) {
      const [address, prefix, ...extra] = entry.split('/')
      const family = isIP(address)
      const bits = Number(prefix)
      const minPrefix = family === 4 ? 24 : 64
      if (extra.length || !family || !/^\d+$/.test(prefix) || bits < minPrefix || bits > (family === 4 ? 32 : 128)) {
        throw new Error(`Invalid TRUST_PROXY entry '${entry}'. Use loopback or a specific IP/CIDR.`)
      }
    } else if (!isIP(entry)) {
      throw new Error(`Invalid TRUST_PROXY entry '${entry}'. Use loopback or a specific IP/CIDR.`)
    }
  }
  return entries
}
export function createApp() {
  const app = express()
  app.disable('x-powered-by')
  if (env.COOKIE_SECURE === 'true') app.set('trust proxy', getTrustedProxyConfig())
  app.use(
    helmet({
      strictTransportSecurity: env.COOKIE_SECURE === 'true' ? undefined : false,
      crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
      contentSecurityPolicy: { directives: { 'upgrade-insecure-requests': null, scriptSrc:["'self'",'https://apis.google.com'],connectSrc:["'self'",'https://identitytoolkit.googleapis.com','https://securetoken.googleapis.com','https://www.googleapis.com','https://oauth2.googleapis.com','https://accounts.google.com','https://firebaseinstallations.googleapis.com'],frameSrc:["'self'",'https://www.google.com','https://accounts.google.com','https://*.firebaseapp.com'],imgSrc:["'self'",'data:','blob:','https://www.google.com','https://*.googleusercontent.com'] } },
    }),
  )
  app.use(
    '/api',
    rateLimit({
      windowMs: 60000,
      limit: 400,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      message: { error: 'Too many requests.' },
    }),
  )
  const webhookLimiter = rateLimit({
    windowMs: 60000,
    limit: 120,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many webhook requests.' },
  })
  app.post(
    '/api/webhooks/razorpay',
    webhookLimiter,
    express.raw({ type: 'application/json', limit: '1mb' }),
    async (req, res, next) => {
      try {
        const result = await ingestWebhookEvent(req.body, req.headers)
        res.json(result)
      } catch (err) {
        next(err)
      }
    },
  )
  app.get('/api/payment-status', async (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    try {
      const result = await verifyAndRecordCallback(req.query)
      res.json(result)
    } catch (err) {
      next(err)
    }
  })
  app.get('/api/payment-status/receipt', async (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    try {
      const result = await getReceiptStatusByToken(req.query?.token || req.query?.receipt || '')
      res.json(result)
    } catch (err) {
      next(err)
    }
  })
  app.use('/api/webhooks/workforce-whatsapp', express.raw({type:'application/json',limit:'128kb'}))
  callbacks(app)
  app.use(express.json({ limit: '2mb' }))
  app.get('/health/live', (req, res) => res.json({ status: 'up' }))
  app.get(['/health', '/health/ready'], async (req, res) => {
    await query('SELECT 1')
    res.json({ status: 'ready', database: 'connected' })
  })
  app.get('/health/attendance', async (req, res) => {
    try {
      await query('SELECT 1')
      const publicOrigin = String(env.ATTENDANCE_PUBLIC_ORIGIN || '').trim()
      if (env.NODE_ENV === 'production') {
        const parsed = new URL(publicOrigin)
        if (parsed.protocol !== 'https:' || parsed.origin !== publicOrigin.replace(/\/$/, '')) throw new Error('Invalid attendance HTTPS origin.')
      }
      res.json({ status: 'ok', service: 'attendance-gateway' })
    } catch {
      res.status(503).json({ status: 'unavailable', service: 'attendance-gateway' })
    }
  })
  const attendanceLimiter = rateLimit({
    windowMs: 60000,
    limit: 60,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many attendance verification requests. Please wait a minute and retry.' },
  })
  app.post('/api/attendance/context', attendanceLimiter, attendanceContext)
  app.post('/api/attendance/location', attendanceLimiter, locate)
  auth(app)
  app.use('/api/google-workspace', googleWorkspace)
  app.use('/api/operations',operations)
  app.use('/api/workforce',workforce)
  app.use('/api', routes)
  app.use('/api', (req, res) => res.status(404).json({ error: 'Resource not found.' }))
  const dist = fileURLToPath(new URL('../frontend/dist/', import.meta.url))
  if (existsSync(dist)) {
    app.use(express.static(dist))
    app.get('/{*path}', (req, res) => res.sendFile('index.html', { root: dist }))
  }
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    if (err instanceof ZodError)
      return res.status(422).json({
        error: err.issues
          .map((i) => [i.path.join('.'), i.message].filter(Boolean).join(' — '))
          .join('. '),
      })
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ error: 'A record with these details already exists.' })
    if (err.code === 'LIMIT_FILE_SIZE')
      return res.status(413).json({ error: 'File exceeds the 10 MB limit.' })
    if (err.code === 'LIMIT_FILE_COUNT')
      return res.status(413).json({ error: 'Select at most 10 files per upload batch.' })
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' })
    const status = err.status >= 400 && err.status <= 599 ? err.status : 500
    if (status === 500) {
      const [code, error] = classifyServerFailure(err)
      const requestId = randomUUID()
      const driverCode = typeof err.code === 'string' && /^(?:ER_|E[A-Z]|PROTOCOL_)[A-Z0-9_]{1,63}$/.test(err.code)
        ? err.code
        : undefined
      console.error('Request failed', { requestId, method: req.method, route: req.route?.path, code, driverCode })
      return res.status(status).json({ error, code, requestId })
    }
    res.status(status).json({ error: err.message })
  })
  return app
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = fileURLToPath(new URL('../frontend/dist/', import.meta.url))
  if (env.NODE_ENV === 'production' && !existsSync(dist)) {
    console.error('Production frontend build is missing. Run `npm run build` before starting the server.')
    process.exit(1)
  }
  if (env.COOKIE_SECURE === 'true') {
    try {
      getTrustedProxyConfig()
    } catch (error) {
      console.error(`Invalid production proxy configuration: ${error.message}`)
      process.exit(1)
    }
  }
  try {
    await query('SELECT 1')
    await query('DELETE FROM sessions WHERE expires<=UNIX_TIMESTAMP()')
  } catch (e) {
    console.error(describeDatabaseError(e))
    await pool.end().catch(() => {})
    process.exit(1)
  }
  const app=createApp()
  let workforceJobs
  let jobs
  const server=app.listen(Number(env.PORT)||5000,env.HOST||'127.0.0.1',async err=>{
    if(err){console.error('HTTP startup failed:',err.code||'listen error');await pool.end();process.exit(1)}
    jobs=startJobs()
    workforceJobs=startWorkforceJobs()
    registerWhatsAppBuyerListeners()
    restoreWorkforceWhatsAppSessions()
    if (typeof process.send === 'function') {
      const wsId = Math.max(1, Number(env.WORKFORCE_WA_BUSINESS_ID || 1))
      getSessionStatus(wsId)
        .then((st) => process.send({ type: 'whatsapp_status', status: st.status, statusLabel: st.statusLabel }))
        .catch(() => {})
    }
    console.log('DuesPilot API listening on port '+(env.PORT||5000))
  })
  let stopping = false
  const stop = () => {
    if (stopping) return
    stopping = true
    const drained = Promise.all([jobs?.stop(),workforceJobs?.stop(),shutdownWhatsAppSessions()])
    server.close(async () => {
      await drained
      await pool.end().catch(() => {})
      process.exit(0)
    })
  }
  process.on('SIGTERM', stop)
  process.on('SIGINT', stop)
  process.on('message', (msg) => {
    if (msg === 'shutdown') stop()
    else if (msg && typeof msg === 'object' && msg.type === 'attendance_runtime') {
      applyAttendanceRuntimeIpc(msg)
    }
  })
}
