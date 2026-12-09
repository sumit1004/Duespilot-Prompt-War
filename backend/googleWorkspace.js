import { Router } from 'express'
import { createHash, createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'
import { z } from 'zod'
import multer from 'multer'
import { rateLimit } from 'express-rate-limit'
import { env, one, query, requireThat, tx } from './db.js'

const router = Router()
const providerLimit=rateLimit({windowMs:60000,limit:30,standardHeaders:'draft-7',legacyHeaders:false,message:{error:'Google Workspace request limit reached. Please wait and retry.'}})
const driveUpload=multer({storage:multer.memoryStorage(),limits:{fileSize:10*1024*1024,files:1,fields:1,parts:2,headerPairs:100}}).single('file')
router.use((req,res,next)=>req.demo?res.status(403).json({error:'Google Workspace integrations are disabled in Demo Mode.'}):next())
const serviceScopes = {
  sheets: ['https://www.googleapis.com/auth/spreadsheets','https://www.googleapis.com/auth/drive.metadata.readonly'],
  drive: ['https://www.googleapis.com/auth/drive.file'],
  calendar: ['https://www.googleapis.com/auth/calendar.events'],
  docs: ['https://www.googleapis.com/auth/documents'],
}
const hash = (value) => createHash('sha256').update(value).digest('hex')
export function sanitizeGoogleSheetCell(value) { return typeof value==='string'&&/^\s*[=+\-@]/.test(value)?"'"+value:value }
let fetchOverride = null
export function setGoogleFetchForTests(fn) { fetchOverride = fn }
function encryptionKey() {
  const value = String(env.GOOGLE_TOKEN_ENCRYPTION_KEY || '').trim()
  const key = /^[a-f\d]{64}$/i.test(value) ? Buffer.from(value, 'hex') : Buffer.from(value, 'base64')
  return key.length === 32 ? key : null
}
export function encryptGoogleToken(value, key = encryptionKey()) {
  if (!key) throw Object.assign(new Error('Google Workspace token encryption is not configured.'), { status: 503 })
  const iv = randomBytes(12), cipher = createCipheriv('aes-256-gcm', key, iv)
  const data = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()])
  return [iv, cipher.getAuthTag(), data].map((part) => part.toString('base64url')).join('.')
}
export function decryptGoogleToken(value, key = encryptionKey()) {
  if (!key) throw Object.assign(new Error('Google Workspace token encryption is not configured.'), { status: 503 })
  const [iv, tag, data] = String(value || '').split('.').map((part) => Buffer.from(part, 'base64url'))
  if (!iv || iv.length !== 12 || !tag || tag.length !== 16 || !data) throw Error('Stored Google token is invalid.')
  const decipher = createDecipheriv('aes-256-gcm', key, iv); decipher.setAuthTag(tag)
  return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8')
}
export function googleWorkspaceConfigured() {
  return Boolean(env.GOOGLE_OAUTH_CLIENT_ID && env.GOOGLE_OAUTH_CLIENT_SECRET && env.GOOGLE_OAUTH_REDIRECT_URI && encryptionKey())
}
function oauthConfig() {
  requireThat(googleWorkspaceConfigured(), 503, 'Google Workspace setup is required. Configure OAuth credentials, callback URL and token encryption key.')
  return { client_id: env.GOOGLE_OAUTH_CLIENT_ID, client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET, redirect_uri: env.GOOGLE_OAUTH_REDIRECT_URI }
}
async function fetchJson(url, options = {}) {
  const response = await (fetchOverride || fetch)(url, { ...options, signal: AbortSignal.timeout(12000) })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw Object.assign(new Error(data.error_description || data.error?.message || 'Google Workspace request failed.'), { status: response.status === 409 ? 409 : 502, code:data.error })
  return data
}
export async function getGoogleAccessToken(businessId, service) {
  const required = serviceScopes[service]
  requireThat(required, 400, 'Unknown Google service.')
  const row = await one('SELECT * FROM google_workspace_connections WHERE business_id=? AND status=?', [businessId,'connected'])
  requireThat(row, 409, 'Connect Google Workspace before using this feature.')
  const granted = new Set(String(row.scopes).split(/\s+/).filter(Boolean))
  requireThat(required.every((scope) => granted.has(scope)), 403, 'Reconnect Google Workspace and authorize this capability first.')
  if (row.expires_at && new Date(String(row.expires_at).replace(' ','T')+'Z').getTime() > Date.now()+60000 && row.access_token_enc)
    return decryptGoogleToken(row.access_token_enc)
  const refresh = decryptGoogleToken(row.refresh_token_enc)
  let tokens
  try{tokens=await fetchJson('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({...oauthConfig(),grant_type:'refresh_token',refresh_token:refresh})})}
  catch(error){if(error.code==='invalid_grant'){await query("UPDATE google_workspace_connections SET status='reauth_required' WHERE business_id=?",[businessId]);throw Object.assign(new Error('Google authorization expired. Reconnect this workspace.'),{status:409})}throw error}
  requireThat(tokens.access_token,502,'Google token refresh failed. Reconnect the workspace.')
  await query('UPDATE google_workspace_connections SET access_token_enc=?,expires_at=DATE_ADD(UTC_TIMESTAMP(),INTERVAL ? SECOND) WHERE business_id=?',[encryptGoogleToken(tokens.access_token),Math.max(1,Number(tokens.expires_in)||3600),businessId])
  return tokens.access_token
}
const googleCall = async (url, token, options={}) => fetchJson(url,{...options,headers:{...(options.headers||{}),Authorization:'Bearer '+token}})
router.get('/maps-status',(req,res)=>res.json({configured:Boolean(env.GOOGLE_MAPS_API_KEY),key:env.GOOGLE_MAPS_API_KEY||null}))
const spreadsheetId = z.string().regex(/^[A-Za-z0-9_-]{10,160}$/)
router.get('/spreadsheets', async (req,res)=>{
  const token=await getGoogleAccessToken(req.b,'sheets')
  const result=await googleCall('https://www.googleapis.com/drive/v3/files?'+new URLSearchParams({q:"mimeType='application/vnd.google-apps.spreadsheet' and trashed=false",pageSize:'100',orderBy:'modifiedTime desc',fields:'files(id,name,modifiedTime)' }),token)
  res.json({files:result.files||[]})
})
router.get('/spreadsheets/:id', async (req,res)=>{
  const id=spreadsheetId.parse(req.params.id),token=await getGoogleAccessToken(req.b,'sheets')
  const result=await googleCall('https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(id)+'?fields=spreadsheetId,properties.title,sheets.properties',token)
  res.json({spreadsheetId:result.spreadsheetId,title:result.properties?.title,sheets:(result.sheets||[]).map((sheet)=>({id:sheet.properties.sheetId,title:sheet.properties.title}))})
})
router.get('/spreadsheets/:id/values', async (req,res)=>{
  const id=spreadsheetId.parse(req.params.id),range=String(req.query.range||'').trim()
  requireThat(range.length<=120&&!/[\r\n\0]/.test(range)&&range.length>0,400,'Choose a valid worksheet range.')
  const token=await getGoogleAccessToken(req.b,'sheets')
  const result=await googleCall('https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(id)+'/values/'+encodeURIComponent(range),token)
  res.json({range:result.range,values:result.values||[]})
})
router.post('/sheets/export',providerLimit,async(req,res)=>{
  requireThat(!req.demo,403,'Google exports are disabled in Demo Mode.')
  const input=z.object({title:z.string().trim().min(1).max(100),headers:z.array(z.string().trim().min(1).max(100)).min(1).max(50),rows:z.array(z.array(z.union([z.string().max(1000),z.number().finite(),z.boolean(),z.null()]))).max(5000)}).parse(req.body)
  requireThat(input.rows.every((row)=>row.length===input.headers.length),422,'Every spreadsheet row must match the header count.')
  const token=await getGoogleAccessToken(req.b,'sheets')
  const created=await googleCall('https://sheets.googleapis.com/v4/spreadsheets',token,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({properties:{title:input.title}})})
  const values=[input.headers,...input.rows].map((row)=>row.map(sanitizeGoogleSheetCell))
  try {
    await googleCall('https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(created.spreadsheetId)+'/values/'+encodeURIComponent('A1')+':append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS',token,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({majorDimension:'ROWS',values})})
  } catch(error) { try{await googleCall('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(created.spreadsheetId),token,{method:'DELETE'})}catch{};throw error }
  res.status(201).json({spreadsheetId:created.spreadsheetId,url:created.spreadsheetUrl})
})
router.get('/drive/files',async(req,res)=>{
  const token=await getGoogleAccessToken(req.b,'drive')
  const q="trashed=false and (mimeType='application/pdf' or mimeType='text/csv' or mimeType='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' or mimeType='application/vnd.ms-excel' or mimeType='image/jpeg' or mimeType='image/png' or mimeType='image/webp')"
  const result=await googleCall('https://www.googleapis.com/drive/v3/files?'+new URLSearchParams({q,pageSize:'100',orderBy:'modifiedTime desc',fields:'files(id,name,mimeType,modifiedTime,webViewLink)'}),token)
  res.json({files:result.files||[]})
})
router.get('/drive/files/:id/content',async(req,res)=>{
  const id=spreadsheetId.parse(req.params.id),token=await getGoogleAccessToken(req.b,'drive')
  const metadata=await googleCall('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(id)+'?fields=id,name,mimeType,size',token)
  const mime=metadata.mimeType
  requireThat(['application/pdf','text/csv','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','application/vnd.ms-excel','image/jpeg','image/png','image/webp'].includes(mime),415,'This Drive file format is not supported for invoice import.')
  requireThat(Number(metadata.size||0)<=10*1024*1024,413,'Drive file exceeds 10 MB.')
  const response=await (fetchOverride||fetch)('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(id)+'?alt=media',{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(12000)})
  requireThat(response.ok,502,'Google Drive could not read this authorized file.')
  const bytes=Buffer.from(await response.arrayBuffer());requireThat(bytes.length>0&&bytes.length<=10*1024*1024,413,'Drive file must be between 1 byte and 10 MB.')
  res.json({id:metadata.id,name:metadata.name,mimeType:mime,contentBase64:bytes.toString('base64')})
})
router.post('/drive/files',providerLimit,driveUpload,async(req,res)=>{
  requireThat(!req.demo,403,'Google Drive is disabled in Demo Mode.')
  const v=z.object({name:z.string().trim().min(1).max(180)}).parse(req.body)
  const bytes=req.file?.buffer;requireThat(bytes?.length>0,400,'Choose a file to save to Google Drive.')
  const mimeType=String(req.file.mimetype).split(';')[0].toLowerCase()
  requireThat(['application/pdf','text/csv','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','image/jpeg','image/png','image/webp'].includes(mimeType),415,'This file type is not supported for Drive save.')
  const signatureOk=mimeType==='application/pdf'?bytes.subarray(0,5).toString()==='%PDF-':mimeType==='image/jpeg'?bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff:mimeType==='image/png'?bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):mimeType==='image/webp'?bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP':mimeType==='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'?bytes.toString('ascii',0,2)==='PK':true
  requireThat(signatureOk,415,'File contents do not match the selected file type.')
  const token=await getGoogleAccessToken(req.b,'drive'),boundary='duespilot_'+randomBytes(18).toString('hex')
  const metadata=JSON.stringify({name:v.name,mimeType})
  const body=Buffer.concat([Buffer.from(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: ${mimeType}\r\n\r\n`),bytes,Buffer.from(`\r\n--${boundary}--` )])
  const created=await googleCall('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink',token,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body})
  requireThat(created.id&&created.webViewLink,502,'Google Drive did not confirm a saved file link.')
  res.status(201).json(created)
})
router.post('/docs',providerLimit,async(req,res)=>{
  requireThat(!req.demo,403,'Google Docs is disabled in Demo Mode.')
  const v=z.object({title:z.string().trim().min(1).max(180),text:z.string().max(100_000)}).parse(req.body)
  const token=await getGoogleAccessToken(req.b,'docs')
  const doc=await googleCall('https://docs.googleapis.com/v1/documents',token,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:v.title})})
  try{if(v.text)await googleCall('https://docs.googleapis.com/v1/documents/'+encodeURIComponent(doc.documentId)+':batchUpdate',token,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({requests:[{insertText:{location:{index:1},text:v.text}}]})})}
  catch(error){try{await googleCall('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(doc.documentId),token,{method:'DELETE'})}catch{};throw error}
  res.status(201).json({documentId:doc.documentId,url:'https://docs.google.com/document/d/'+encodeURIComponent(doc.documentId)+'/edit'})
})
router.post('/calendar/events',providerLimit,async(req,res)=>{
  requireThat(!req.demo,403,'Google Calendar is disabled in Demo Mode.')
  const localOrOffset=z.string().refine((value)=>/^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d)?(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)?$/.test(value),'Use a valid calendar date and time.')
  const v=z.object({eventKey:z.string().regex(/^[a-zA-Z0-9:_-]{1,160}$/),title:z.string().trim().min(1).max(200),start:localOrOffset,end:localOrOffset,timezone:z.string().min(1).max(80),description:z.string().max(2000).optional()}).parse(req.body)
  requireThat(Date.parse(v.end)>Date.parse(v.start),422,'Event end must be after its start.')
  try{new Intl.DateTimeFormat('en',{timeZone:v.timezone})}catch{throw Object.assign(new Error('Choose a valid IANA workspace timezone.'),{status:422})}
  const token=await getGoogleAccessToken(req.b,'calendar'),old=await one('SELECT provider_event_id FROM google_event_mappings WHERE business_id=? AND event_key=?',[req.b,v.eventKey])
  const event={id:'duespilot'+createHash('sha256').update(String(req.b)+':'+v.eventKey).digest('hex').slice(0,32),summary:v.title,description:v.description||'',start:{dateTime:v.start,timeZone:v.timezone},end:{dateTime:v.end,timeZone:v.timezone}}
  const apiUrl='https://www.googleapis.com/calendar/v3/calendars/primary/events'+(old?'/'+encodeURIComponent(old.provider_event_id):'')
  let result
  try{result=await googleCall(apiUrl,token,{method:old?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(event)})}
  catch(error){
    if(old || error.status!==409) throw error
    const eventUrl=apiUrl+'/'+encodeURIComponent(event.id)
    await googleCall(eventUrl,token,{method:'GET'})
    result=await googleCall(eventUrl,token,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(event)})
  }
  await query('INSERT INTO google_event_mappings(business_id,event_key,provider_event_id) VALUES(?,?,?) ON DUPLICATE KEY UPDATE provider_event_id=VALUES(provider_event_id)',[req.b,v.eventKey,result.id])
  res.status(old?200:201).json({eventId:result.id,url:result.htmlLink,updated:Boolean(old)})
})
router.get('/status', async (req, res) => {
  const row = await one('SELECT email,scopes,status,expires_at FROM google_workspace_connections WHERE business_id=? AND user_id=?', [req.b, req.session.user])
  const scopes = new Set(String(row?.scopes || '').split(/\s+/).filter(Boolean))
  res.json({ configured: googleWorkspaceConfigured(), connected: row?.status === 'connected', email: row?.email || null, status: row?.status || (googleWorkspaceConfigured() ? 'not_connected' : 'setup_required'), services: Object.fromEntries(Object.entries(serviceScopes).map(([service, required]) => [service, { authorized: Boolean(row?.status === 'connected' && required.every((scope) => scopes.has(scope))) }])) })
})
router.post('/connect', providerLimit, async (req, res) => {
  requireThat(!req.demo, 403, 'Google Workspace is disabled in Demo Mode.')
  const { service } = z.object({ service: z.enum(['sheets','drive','calendar','docs']) }).parse(req.body)
  const cfg = oauthConfig(), state = randomBytes(32).toString('base64url')
  const scopes = ['openid','email','profile',...serviceScopes[service]]
  await query('DELETE FROM google_oauth_states WHERE expires_at<UTC_TIMESTAMP()-INTERVAL 1 DAY')
  await query('INSERT INTO google_oauth_states(state_hash,user_id,business_id,scopes,expires_at) VALUES(?,?,?,?,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 10 MINUTE))', [hash(state), req.session.user, req.b, scopes.join(' ')])
  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  url.search = new URLSearchParams({ client_id:cfg.client_id, redirect_uri:cfg.redirect_uri, response_type:'code',scope:scopes.join(' '),state,access_type:'offline',include_granted_scopes:'true',prompt:'consent' })
  res.json({ authorizationUrl: url.toString() })
})
router.get('/callback', providerLimit, async (req, res) => {
  try {
    if (req.query.error === 'access_denied') throw Object.assign(new Error('Google Workspace authorization was cancelled.'),{status:400})
    requireThat(!req.demo && req.session.user, 401, 'Sign in to the workspace that started this Google connection.')
    const v = z.object({ state:z.string().min(30).max(128), code:z.string().min(1).max(4096) }).parse(req.query)
    const row = await tx(async (db) => {
      const state = await one('SELECT * FROM google_oauth_states WHERE state_hash=? AND user_id=? AND business_id=? AND expires_at>UTC_TIMESTAMP() AND consumed_at IS NULL FOR UPDATE', [hash(v.state),req.session.user,req.session.b], db)
      requireThat(state, 400, 'Google authorization expired or was already used. Start the connection again.')
      await query('UPDATE google_oauth_states SET consumed_at=UTC_TIMESTAMP() WHERE state_hash=? AND consumed_at IS NULL', [hash(v.state)], db)
      return state
    })
    const cfg = oauthConfig()
    const tokens = await fetchJson('https://oauth2.googleapis.com/token', { method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({...cfg,grant_type:'authorization_code',code:v.code}) })
    requireThat(tokens.access_token, 502, 'Google did not return an access token. Reconnect and approve access.')
    const userInfo = await fetchJson('https://openidconnect.googleapis.com/v1/userinfo', { headers:{Authorization:'Bearer '+tokens.access_token} })
    requireThat(userInfo.email && userInfo.email_verified === true && userInfo.sub, 502, 'Google did not return a verified account identity.')
    const existing = await one('SELECT refresh_token_enc FROM google_workspace_connections WHERE business_id=? AND user_id=? AND google_subject=?', [row.business_id,row.user_id,userInfo.sub])
    requireThat(tokens.refresh_token || existing, 502, 'Google did not return the required offline authorization. Reconnect and approve access.')
    const granted = new Set(String(tokens.scope || '').split(/\s+/).filter(Boolean))
    requireThat(String(row.scopes).split(/\s+/).filter((scope)=>!['openid','email','profile'].includes(scope)).every((scope)=>granted.has(scope)),502,'Google did not grant the requested capability. Restart authorization and approve access.')
    const encryptedRefresh = tokens.refresh_token ? encryptGoogleToken(tokens.refresh_token) : existing.refresh_token_enc
    await query(`INSERT INTO google_workspace_connections(business_id,user_id,google_subject,email,access_token_enc,refresh_token_enc,expires_at,scopes,status) VALUES(?,?,?,?,?,?,DATE_ADD(UTC_TIMESTAMP(),INTERVAL ? SECOND),?, 'connected') ON DUPLICATE KEY UPDATE google_subject=VALUES(google_subject),email=VALUES(email),access_token_enc=VALUES(access_token_enc),refresh_token_enc=VALUES(refresh_token_enc),expires_at=VALUES(expires_at),scopes=VALUES(scopes),status='connected'`, [row.business_id,row.user_id,userInfo.sub,userInfo.email,encryptGoogleToken(tokens.access_token),encryptedRefresh,Math.max(1,Number(tokens.expires_in)||3600),granted.size?Array.from(granted).join(' '):row.scopes])
    res.redirect(new URL('/app/settings/integrations?google=connected', env.FRONTEND_URL || env.PUBLIC_BASE_URL).toString())
  } catch(error) {
    const target = new URL('/app/settings/integrations?google=error', env.FRONTEND_URL || env.PUBLIC_BASE_URL)
    target.searchParams.set('message',String(error.message || 'Google authorization failed.').slice(0,180))
    res.redirect(target.toString())
  }
})
router.delete('/disconnect', async (req, res) => {
  requireThat(!req.demo, 403, 'Google Workspace is disabled in Demo Mode.')
  const row = await one('SELECT refresh_token_enc FROM google_workspace_connections WHERE business_id=? AND user_id=?', [req.b,req.session.user])
  if(row) {
    const token = decryptGoogleToken(row.refresh_token_enc)
    const response=await (fetchOverride||fetch)('https://oauth2.googleapis.com/revoke',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({token}),signal:AbortSignal.timeout(12000)})
    requireThat(response.ok||response.status===400,502,'Google could not confirm token revocation. The connection was kept; retry disconnect.')
    await query('DELETE FROM google_workspace_connections WHERE business_id=? AND user_id=?',[req.b,req.session.user])
  }
  res.json({ disconnected:true })
})
export default router
