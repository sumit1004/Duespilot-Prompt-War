import { api } from './common'

let initialized
let client
export async function prepareGoogleAuth(config) {
  if (!initialized) initialized = (async () => {
    const [{initializeApp},{GoogleAuthProvider,getAuth,inMemoryPersistence,setPersistence,signInWithPopup,signOut}] = await Promise.all([import('@firebase/app'),import('@firebase/auth')])
    const app = initializeApp(config, 'duespilot-google-auth')
    const auth = getAuth(app)
    await setPersistence(auth, inMemoryPersistence)
    return {auth,GoogleAuthProvider,signInWithPopup,signOut}
  })()
  client=await initialized
  return client
}
export function beginGooglePopup() {
  if (!client) throw new Error('Google sign-in is still initializing. Try again in a moment.')
  const provider=new client.GoogleAuthProvider()
  provider.setCustomParameters({prompt:'select_account'})
  return client.signInWithPopup(client.auth,provider)
}
export async function getGoogleIdToken(popupPromise) {
  const result=await popupPromise
  try { return await result.user.getIdToken() }
  finally { await client.signOut(client.auth) }
}
