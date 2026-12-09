import './offline.js'
import dotenv from 'dotenv'

// Only an explicit shell/CI selection can authorize a database test.
const file =
  dotenv.config({ path: new URL('../backend/.env', import.meta.url), processEnv: {}, quiet: true })
    .parsed || {}
const db = process.env.DB_NAME || ''
const configuredHost = process.env.DB_HOST ?? file.DB_HOST ?? '127.0.0.1'
const host = configuredHost.trim().toLowerCase()
if (
  !/^[a-zA-Z0-9_]{1,59}_(qa|test)$/.test(db) ||
  db.toLowerCase() === (file.DB_NAME || 'duespilot').trim().toLowerCase() ||
  !['localhost', '127.0.0.1', '::1'].includes(host)
) {
  throw Error(
    'Select an explicit local DB_NAME ending in _qa or _test, different from backend/.env.',
  )
}

// Use the exact value that passed validation, even when dotenv loads later.
process.env.DB_HOST = host
// MySQL 8 CI fixtures use caching_sha2_password without TLS. Enable key retrieval
// only after the disposable schema and loopback host have passed the guards above.
process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL = 'true'
