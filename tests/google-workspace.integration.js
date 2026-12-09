import assert from 'node:assert/strict'
import { createHash, randomBytes, randomUUID } from 'node:crypto'
import test, { after } from 'node:test'
import request from 'supertest'
import { createApp } from '../backend/server.js'
import { env, one, pool, query } from '../backend/db.js'
import { decryptGoogleToken, setGoogleFetchForTests } from '../backend/googleWorkspace.js'
import { setFirebaseVerifierForTests } from '../backend/firebaseAuth.js'

const app = createApp()
const ids = []
after(async () => {
  try {
    for (const id of ids) await query('DELETE FROM users WHERE id=?', [id])
  } finally {
    await pool.end()
  }
})

function client() {
  const agent = request.agent(app)
  let csrf
  return async (method, path, body) => {
    let operation = agent[method]('/api' + path)
    if (csrf) operation = operation.set('X-CSRF-Token', csrf)
    if (body) operation = operation.send(body)
    const result = await operation
    csrf = result.body.csrf || csrf
    return result
  }
}

async function owner() {
  const call = client()
  const email = randomUUID() + '@example.invalid'
  const password = randomBytes(24).toString('base64url')
  assert.equal((await call('get', '/auth/me')).status, 200)
  const signup = await call('post', '/auth/signup', {
    name: 'Fixture owner',
    business: 'Google workflow QA',
    email,
    password,
    confirm: password,
  })
  assert.equal(signup.status, 201, signup.text)
  const user = signup.body.user
  ids.push(user.id)
  return { call, user, email, password }
}

const base = '/google-workspace'
const scopes = {
  sheets:
    'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.metadata.readonly',
  drive: 'https://www.googleapis.com/auth/drive.file',
  docs: 'https://www.googleapis.com/auth/documents',
  calendar: 'https://www.googleapis.com/auth/calendar.events',
}
const allScopes = Object.values(scopes).join(' ')
const callbackPath = (state) =>
  base + '/callback?' + new URLSearchParams({ state, code: 'fixture-code' })

test('Google OAuth and operations enforce account, workspace, scope and provider boundaries', async (t) => {
  const a = await owner()
  const b = await owner()
  assert.equal((await request(app).get('/api' + base + '/status')).status, 401)
  assert.equal((await a.call('get', base + '/status')).body.status, 'setup_required')
  assert.equal((await a.call('post', base + '/connect', { service: 'sheets' })).status, 503)
  const config = {
    GOOGLE_OAUTH_CLIENT_ID: 'fixture.apps.googleusercontent.com',
    GOOGLE_OAUTH_CLIENT_SECRET: randomBytes(24).toString('hex'),
    GOOGLE_OAUTH_REDIRECT_URI: 'http://localhost:5000/api/google-workspace/callback',
    GOOGLE_TOKEN_ENCRYPTION_KEY: randomBytes(32).toString('hex'),
  }
  const original = Object.fromEntries(Object.keys(config).map((key) => [key, env[key]]))
  Object.assign(env, config)
  t.after(() => {
    Object.assign(env, original)
    setGoogleFetchForTests(null)
  })
  let tokenCalls = 0
  let subject = 'fixture-subject'
  let includeRefresh = true
  let granted = allScopes
  let refreshRevoked = false
  let failSheetWrite = false
  let removedSheet = false
  let driveMime = 'text/csv'
  let simulateTimeout = false
  const calendarMethods = []
  const csv = 'Invoice Number,Total\nQA-1,125\n'
  setGoogleFetchForTests(async (input, options) => {
    const url = new URL(input)
    assert.ok(options.signal instanceof AbortSignal)
    if (url.href === 'https://oauth2.googleapis.com/token') {
      tokenCalls++
      assert.equal(options.body.get('client_secret'), config.GOOGLE_OAUTH_CLIENT_SECRET)
      if (options.body.get('grant_type') === 'refresh_token') {
        assert.equal(options.body.get('refresh_token'), 'fixture-refresh')
        return refreshRevoked
          ? Response.json({ error: 'invalid_grant' }, { status: 400 })
          : Response.json({ access_token: 'fixture-refreshed', expires_in: 3600 })
      }
      assert.equal(options.body.get('code'), 'fixture-code')
      return Response.json({
        access_token: 'fixture-access',
        scope: granted,
        expires_in: 3600,
        ...(includeRefresh ? { refresh_token: 'fixture-refresh' } : {}),
      })
    }
    if (url.href === 'https://openidconnect.googleapis.com/v1/userinfo') {
      assert.equal(options.headers.Authorization, 'Bearer fixture-access')
      return Response.json({ sub: subject, email: 'google@example.invalid', email_verified: true })
    }
    if (url.href === 'https://oauth2.googleapis.com/revoke') {
      assert.equal(options.body.get('token'), 'fixture-refresh')
      return new Response(null, { status: 200 })
    }
    assert.match(options.headers.Authorization, /^Bearer fixture-(access|refreshed)$/)
    if (url.pathname === '/v4/spreadsheets/fixture-sheet/values/Sheet1') {
      if (simulateTimeout) throw new DOMException('Timed out', 'TimeoutError')
      return Response.json({
        range: 'Sheet1',
        values: [
          ['Invoice Number', 'Total'],
          ['QA-1', 125],
        ],
      })
    }
    if (url.pathname === '/v4/spreadsheets') {
      assert.equal(JSON.parse(options.body).properties.title, 'QA export')
      return Response.json({
        spreadsheetId: 'fixture-sheet',
        spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/fixture-sheet',
      })
    }
    if (url.pathname.endsWith('/values/A1:append')) {
      assert.deepEqual(JSON.parse(options.body).values, [
        ['Invoice', 'Total'],
        ["'=3+2", 125],
      ])
      return failSheetWrite
        ? Response.json({ error: { message: 'Worksheet unavailable' } }, { status: 503 })
        : Response.json({})
    }
    if (url.pathname === '/drive/v3/files/fixture-sheet') {
      assert.equal(options.method, 'DELETE')
      removedSheet = true
      return new Response(null, { status: 204 })
    }
    if (url.pathname === '/drive/v3/files/fixture-file') {
      return url.searchParams.get('alt') === 'media'
        ? new Response(csv)
        : Response.json({
            id: 'fixture-file',
            name: 'invoices.csv',
            mimeType: driveMime,
            size: String(csv.length),
          })
    }
    if (url.pathname === '/v1/documents') {
      assert.equal(JSON.parse(options.body).title, 'Recovery')
      return Response.json({ documentId: 'fixture-doc' })
    }
    if (url.pathname === '/v1/documents/fixture-doc:batchUpdate') {
      assert.equal(JSON.parse(options.body).requests[0].insertText.text, 'Verified ledger summary')
      return Response.json({})
    }
    if (url.pathname.startsWith('/calendar/v3/calendars/primary/events')) {
      const event = JSON.parse(options.body)
      calendarMethods.push(options.method)
      assert.equal(event.start.timeZone, 'Asia/Kolkata')
      if (options.method === 'PUT') assert.ok(url.pathname.endsWith('/' + event.id))
      return Response.json({
        id: event.id,
        htmlLink: 'https://calendar.google.com/calendar/event?eid=fixture',
      })
    }
    assert.fail('Unexpected Google fixture request: ' + url.pathname)
  })

  const start = async (service = 'sheets') => {
    const response = await a.call('post', base + '/connect', { service })
    assert.equal(response.status, 200, response.text)
    const url = new URL(response.body.authorizationUrl)
    assert.equal(url.origin, 'https://accounts.google.com')
    assert.equal(url.searchParams.has('client_secret'), false)
    assert.equal(response.text.includes(config.GOOGLE_OAUTH_CLIENT_SECRET), false)
    assert.equal(url.searchParams.get('redirect_uri'), config.GOOGLE_OAUTH_REDIRECT_URI)
    assert.ok(url.searchParams.get('scope').includes(scopes[service]))
    const state = url.searchParams.get('state')
    assert.match(state, /^[\w-]{43}$/)
    return state
  }
  const expectCallback = async (call, path, result) => {
    const response = await call('get', path)
    assert.equal(response.status, 302)
    const redirect = new URL(response.headers.location)
    assert.equal(redirect.pathname, '/app/settings/integrations')
    assert.equal(redirect.searchParams.get('google'), result, redirect.search)
  }
  const state = await start()
  const hash = createHash('sha256').update(state).digest('hex')
  const pending = await one(
    'SELECT business_id,consumed_at FROM google_oauth_states WHERE state_hash=?',
    [hash],
  )
  assert.equal(pending.business_id, a.user.business_id)
  assert.equal(pending.consumed_at, null)
  await expectCallback(b.call, callbackPath(state), 'error')
  await expectCallback(a.call, base + '/callback?code=fixture-code', 'error')
  await expectCallback(a.call, base + '/callback?error=access_denied', 'error')
  assert.equal(tokenCalls, 0)
  await expectCallback(a.call, callbackPath(state), 'connected')
  await expectCallback(a.call, callbackPath(state), 'error')
  assert.equal(tokenCalls, 1)
  const expired = await start()
  await query('UPDATE google_oauth_states SET expires_at=UTC_TIMESTAMP() WHERE state_hash=?', [
    createHash('sha256').update(expired).digest('hex'),
  ])
  await expectCallback(a.call, callbackPath(expired), 'error')
  assert.equal(tokenCalls, 1)

  const connection = () =>
    one('SELECT * FROM google_workspace_connections WHERE business_id=?', [a.user.business_id])
  const stored = await connection()
  assert.notEqual(stored.refresh_token_enc, 'fixture-refresh')
  assert.equal(decryptGoogleToken(stored.refresh_token_enc), 'fixture-refresh')
  includeRefresh = false
  subject = 'different-account'
  await expectCallback(a.call, callbackPath(await start()), 'error')
  assert.equal((await connection()).google_subject, stored.google_subject)
  subject = stored.google_subject
  granted = scopes.sheets
  await expectCallback(a.call, callbackPath(await start('calendar')), 'error')
  await expectCallback(a.call, callbackPath(await start()), 'connected')
  assert.equal((await a.call('get', base + '/status')).body.services.calendar.authorized, false)
  assert.equal((await a.call('get', base + '/drive/files/fixture-file/content')).status, 403)
  granted = allScopes
  await expectCallback(a.call, callbackPath(await start()), 'connected')
  assert.equal((await b.call('get', base + '/status')).body.connected, false)
  assert.equal((await b.call('get', base + '/drive/files/fixture-file/content')).status, 409)

  const values = base + '/spreadsheets/fixture-sheet/values?range=Sheet1'
  await query(
    'UPDATE google_workspace_connections SET expires_at=UTC_TIMESTAMP() WHERE business_id=?',
    [a.user.business_id],
  )
  assert.deepEqual((await a.call('get', values)).body.values, [
    ['Invoice Number', 'Total'],
    ['QA-1', 125],
  ])
  assert.equal(decryptGoogleToken((await connection()).access_token_enc), 'fixture-refreshed')
  assert.equal((await a.call('get', base + '/spreadsheets/fixture-sheet/values')).status, 400)
  simulateTimeout = true
  assert.equal((await a.call('get', values)).status, 500)
  simulateTimeout = false
  const exportBody = { title: 'QA export', headers: ['Invoice', 'Total'], rows: [['=3+2', 125]] }
  assert.equal((await a.call('post', base + '/sheets/export', exportBody)).status, 201)
  failSheetWrite = true
  assert.equal((await a.call('post', base + '/sheets/export', exportBody)).status, 502)
  assert.equal(removedSheet, true)
  assert.equal(
    (await a.call('post', base + '/sheets/export', { ...exportBody, rows: [['short']] })).status,
    422,
  )
  const file = await a.call('get', base + '/drive/files/fixture-file/content')
  assert.equal(file.status, 200, file.text)
  assert.equal(Buffer.from(file.body.contentBase64, 'base64').toString(), csv)
  driveMime = 'text/html'
  assert.equal((await a.call('get', base + '/drive/files/fixture-file/content')).status, 415)
  assert.equal(
    (await a.call('post', base + '/docs', { title: 'Recovery', text: 'Verified ledger summary' }))
      .status,
    201,
  )
  const event = {
    eventKey: 'invoice:qa-1',
    title: 'Follow up',
    start: '2026-12-10T09:00:00+05:30',
    end: '2026-12-10T09:30:00+05:30',
    timezone: 'Asia/Kolkata',
  }
  assert.equal((await b.call('post', base + '/calendar/events', event)).status, 409)
  const created = await a.call('post', base + '/calendar/events', event)
  const updated = await a.call('post', base + '/calendar/events', {
    ...event,
    title: 'Updated follow-up',
  })
  assert.equal(created.status, 201, created.text)
  assert.equal(updated.status, 200, updated.text)
  assert.equal(created.body.eventId, updated.body.eventId)
  assert.deepEqual(calendarMethods, ['POST', 'PUT'])
  assert.equal(
    (
      await one('SELECT COUNT(*) n FROM google_event_mappings WHERE business_id=?', [
        a.user.business_id,
      ])
    ).n,
    1,
  )

  const demo = client()
  await demo('get', '/auth/me')
  assert.equal((await demo('post', '/demo/enter')).status, 200)
  assert.equal((await demo('get', base + '/status')).status, 403)
  assert.equal((await demo('post', base + '/connect', { service: 'sheets' })).status, 403)
  assert.equal((await demo('post', '/demo/exit')).status, 200)
  refreshRevoked = true
  await query(
    'UPDATE google_workspace_connections SET expires_at=UTC_TIMESTAMP() WHERE business_id=?',
    [a.user.business_id],
  )
  assert.equal((await a.call('get', values)).status, 409)
  assert.equal((await connection()).status, 'reauth_required')
  assert.equal((await a.call('delete', base + '/disconnect')).status, 200)
  assert.equal(await connection(), undefined)
})

test('Firebase linking requires an owner session and never merges matching email automatically', async (t) => {
  const a = await owner()
  const b = await owner()
  const publicClient = client()
  const sessionBefore = await publicClient('get', '/auth/me')
  const token = { idToken: 'firebase-fixture-token-value' }
  const project = 'duespilot-fixture'
  const original = env.FIREBASE_PROJECT_ID
  env.FIREBASE_PROJECT_ID = project
  let issuer = 'https://securetoken.google.com/another-project'
  let expired = false
  setFirebaseVerifierForTests(async () => {
    if (expired) throw Object.assign(new Error('Firebase ID token has expired.'), { status: 401 })
    return {
      uid: 'fixture-' + a.user.id,
      aud: project,
      iss: issuer,
      email: a.email,
      email_verified: true,
      firebase: { sign_in_provider: 'google.com' },
    }
  })
  t.after(() => {
    env.FIREBASE_PROJECT_ID = original
    setFirebaseVerifierForTests(null)
  })
  assert.equal((await publicClient('post', '/auth/google/link', token)).status, 401)
  assert.equal((await publicClient('post', '/auth/google', token)).status, 401)
  issuer = 'https://securetoken.google.com/' + project
  expired = true
  assert.equal((await publicClient('post', '/auth/google', token)).status, 401)
  expired = false
  assert.equal((await publicClient('post', '/auth/google', token)).status, 409)
  assert.equal((await a.call('post', '/auth/google/link', token)).body.linked, true)
  assert.equal((await b.call('post', '/auth/google/link', token)).status, 409)
  assert.equal((await b.call('get', '/auth/google/identity')).body.linked, false)
  const signIn = await publicClient('post', '/auth/google', token)
  assert.equal(signIn.status, 200, signIn.text)
  assert.equal(signIn.body.user.business_id, a.user.business_id)
  assert.notEqual(signIn.body.csrf, sessionBefore.body.csrf)
  assert.notDeepEqual(signIn.headers['set-cookie'], sessionBefore.headers['set-cookie'])
})
