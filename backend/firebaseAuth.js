import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { env } from './db.js'

let verifierOverride = null
export function setFirebaseVerifierForTests(verifier) {
  verifierOverride = verifier
}
export function firebaseWebConfig() {
  const values = {
    apiKey: env.FIREBASE_WEB_API_KEY,
    authDomain: env.FIREBASE_AUTH_DOMAIN,
    projectId: env.FIREBASE_PROJECT_ID,
    appId: env.FIREBASE_WEB_APP_ID,
  }
  return Object.values(values).every(Boolean) ? values : null
}
export function firebaseAdminConfigured() {
  return Boolean(env.FIREBASE_PROJECT_ID && env.FIREBASE_CLIENT_EMAIL && env.FIREBASE_PRIVATE_KEY)
}
function adminAuth() {
  if (!firebaseAdminConfigured())
    return null
  const app =
    getApps().find((candidate) => candidate.name === 'duespilot-firebase-auth') ||
    initializeApp(
      {
        credential: cert({
          projectId: env.FIREBASE_PROJECT_ID,
          clientEmail: env.FIREBASE_CLIENT_EMAIL,
          privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        }),
        projectId: env.FIREBASE_PROJECT_ID,
      },
      'duespilot-firebase-auth',
    )
  return getAuth(app)
}
export async function verifyGoogleFirebaseToken(token) {
  if (typeof token !== 'string' || token.length < 20 || token.length > 8192)
    throw Object.assign(new Error('A valid Google sign-in token is required.'), { status: 400 })
  let decoded
  if (verifierOverride) decoded = await verifierOverride(token)
  else {
    const auth = adminAuth()
    if (!auth)
      throw Object.assign(new Error('Google sign-in setup is required. Configure Firebase Web and Admin credentials.'), { status: 503 })
    decoded = await auth.verifyIdToken(token, true)
  }
  const project = env.FIREBASE_PROJECT_ID
  const provider = decoded?.firebase?.sign_in_provider
  if (
    (project && (decoded.aud !== project || decoded.iss !== `https://securetoken.google.com/${project}`)) ||
    !decoded?.uid ||
    !decoded.email ||
    decoded.email_verified !== true ||
    provider !== 'google.com'
  ) throw Object.assign(new Error('Use a verified Google account from the configured Firebase project.'), { status: 401 })
  return {
    uid: String(decoded.uid),
    email: String(decoded.email).trim().toLowerCase(),
    name: String(decoded.name || decoded.email.split('@')[0]).trim().slice(0, 100),
  }
}
