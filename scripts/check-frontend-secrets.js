import { readdir, readFile } from 'node:fs/promises'
import { relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const rules = [
  ['private key material', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ['Google OAuth client secret', /GOCSPX-[A-Za-z0-9_-]{20,}/],
  ['Google OAuth access token', /ya29\.[A-Za-z0-9_-]{16,}/],
  ['AWS access key ID', /\bAKIA[0-9A-Z]{16}\b/],
  ['GitHub access token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/],
  ['npm access token', /\bnpm_[A-Za-z0-9]{30,}\b/],
  [
    'private environment variable assignment',
    /\b(?:DB_PASSWORD|SESSION_SECRET|GOOGLE_CLIENT_SECRET|GOOGLE_TOKEN_ENCRYPTION_KEY|FIREBASE_PRIVATE_KEY|EMAIL_APP_PASSWORD|RAZORPAY_KEY_SECRET|RAZORPAY_WEBHOOK_SECRET|WORKFORCE_WA_APP_SECRET)\b\s*[:=]\s*["'`][^"'`\r\n]{8,}["'`]/i,
  ],
]

export function findCredentialMarkers(source) {
  return rules.filter(([, pattern]) => pattern.test(String(source))).map(([name]) => name)
}

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = resolve(directory, entry.name)
      return entry.isDirectory() ? listFiles(path) : entry.isFile() ? [path] : []
    }),
  )
  return nested.flat()
}

export async function scanBuiltAssets(assets = resolve('frontend/dist')) {
  const files = await listFiles(assets)
  let findings = 0
  for (const file of files) {
    const content = await readFile(file, 'utf8')
    for (const rule of findCredentialMarkers(content)) {
      findings += 1
      console.error(`${relative(process.cwd(), file)}: possible ${rule}`)
    }
  }
  if (findings) process.exitCode = 1
  else console.log(`Frontend secret-marker scan passed (${files.length} generated assets).`)
  return findings
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await scanBuiltAssets()
