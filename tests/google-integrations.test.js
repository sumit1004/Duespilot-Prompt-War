import test from 'node:test'
import assert from 'node:assert/strict'
import {
  decryptGoogleToken,
  encryptGoogleToken,
  sanitizeGoogleSheetCell,
} from '../backend/googleWorkspace.js'
import {
  firebaseAdminConfigured,
  firebaseWebConfig,
  setFirebaseVerifierForTests,
  verifyGoogleFirebaseToken,
} from '../backend/firebaseAuth.js'

test('Firebase requires explicit configuration and validates tokens before using the verifier', async () => {
  assert.equal(firebaseWebConfig(), null)
  assert.equal(firebaseAdminConfigured(), false)
  await assert.rejects(verifyGoogleFirebaseToken('short'), { status: 400 })
  await assert.rejects(verifyGoogleFirebaseToken('x'.repeat(8193)), { status: 400 })
  await assert.rejects(verifyGoogleFirebaseToken('fixture-token-12345678901234567890'), {
    status: 503,
  })
})

test('Google Workspace token encryption authenticates and round-trips tokens', () => {
  const key = Buffer.alloc(32, 7)
  const encrypted = encryptGoogleToken('refresh-token-fixture', key)
  assert.notEqual(encrypted, 'refresh-token-fixture')
  assert.equal(decryptGoogleToken(encrypted, key), 'refresh-token-fixture')
  assert.throws(() => decryptGoogleToken(encrypted, Buffer.alloc(32, 8)))
})

test('Google Sheets export neutralizes formula-like text without altering numeric values', () => {
  for (const value of ['=HYPERLINK("https://example.invalid")', ' +SUM(A1:A2)', '-2+3', '@cmd'])
    assert.equal(sanitizeGoogleSheetCell(value), "'" + value)
  assert.equal(sanitizeGoogleSheetCell('normal invoice text'), 'normal invoice text')
  assert.equal(sanitizeGoogleSheetCell(125.25), 125.25)
})

test('Firebase Google verifier requires the expected project, verified email and Google provider', async () => {
  const original = process.env.FIREBASE_PROJECT_ID
  process.env.FIREBASE_PROJECT_ID = 'duespilot-fixture'
  try {
    setFirebaseVerifierForTests(async () => ({
      uid: 'google-uid',
      aud: 'duespilot-fixture',
      iss: 'https://securetoken.google.com/duespilot-fixture',
      email: 'Person@Example.com',
      email_verified: true,
      name: 'Person',
      firebase: { sign_in_provider: 'google.com' },
    }))
    assert.deepEqual(await verifyGoogleFirebaseToken('fixture-token-12345678901234567890'), {
      uid: 'google-uid',
      email: 'person@example.com',
      name: 'Person',
    })
    setFirebaseVerifierForTests(async () => ({
      uid: 'google-uid',
      aud: 'other-project',
      iss: 'https://securetoken.google.com/duespilot-fixture',
      email: 'p@example.com',
      email_verified: true,
      firebase: { sign_in_provider: 'google.com' },
    }))
    await assert.rejects(
      () => verifyGoogleFirebaseToken('fixture-token-12345678901234567890'),
      /configured Firebase project/,
    )
    setFirebaseVerifierForTests(async () => ({
      uid: 'google-uid',
      aud: 'duespilot-fixture',
      iss: 'https://securetoken.google.com/duespilot-fixture',
      email: 'p@example.com',
      email_verified: false,
      firebase: { sign_in_provider: 'google.com' },
    }))
    await assert.rejects(
      () => verifyGoogleFirebaseToken('fixture-token-12345678901234567890'),
      /verified Google account/,
    )
    setFirebaseVerifierForTests(async () => ({
      uid: 'google-uid',
      aud: 'duespilot-fixture',
      iss: 'https://securetoken.google.com/duespilot-fixture',
      email: 'p@example.com',
      email_verified: true,
      firebase: { sign_in_provider: 'password' },
    }))
    await assert.rejects(
      () => verifyGoogleFirebaseToken('fixture-token-12345678901234567890'),
      /verified Google account/,
    )
  } finally {
    setFirebaseVerifierForTests(null)
    if (original === undefined) delete process.env.FIREBASE_PROJECT_ID
    else process.env.FIREBASE_PROJECT_ID = original
  }
})
