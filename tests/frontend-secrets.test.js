import test from 'node:test'
import assert from 'node:assert/strict'
import { findCredentialMarkers } from '../scripts/check-frontend-secrets.js'

test('frontend secret marker scan detects private environment assignments without returning their values', () => {
  const markers = findCredentialMarkers('const config={SESSION_SECRET:"a-secret-value-that-must-not-be-bundled"}')
  assert.deepEqual(markers, ['private environment variable assignment'])
})

test('frontend secret marker scan catches private keys and OAuth tokens but allows public Firebase web keys', () => {
  const privateMarkers = findCredentialMarkers(
    '-----BEGIN PRIVATE KEY----- GOCSPX-012345678901234567890123456789 ya29.012345678901234567890123',
  )
  assert.deepEqual(privateMarkers, [
    'private key material',
    'Google OAuth client secret',
    'Google OAuth access token',
  ])
  assert.deepEqual(findCredentialMarkers('apiKey:"AIzaSyExamplePublicWebKey123456789"'), [])
})
