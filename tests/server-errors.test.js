import assert from 'node:assert/strict'
import test from 'node:test'
import { classifyServerFailure } from '../backend/server.js'

test('server distinguishes unavailable databases from SQL incompatibility without exposing errors', () => {
  assert.deepEqual(classifyServerFailure({ code: 'ETIMEDOUT' }), [
    'DATABASE_UNAVAILABLE',
    'Request failed. Check the database connection.',
  ])
  assert.deepEqual(
    classifyServerFailure({ code: 'ER_PARSE_ERROR', sqlMessage: 'private query text' }),
    [
      'DATABASE_QUERY_ERROR',
      'A database query could not be completed. Contact support with the reference.',
    ],
  )
  assert.deepEqual(
    classifyServerFailure({ code: 'UNKNOWN', message: 'private provider details' }),
    [
      'INTERNAL_ERROR',
      'The request could not be completed. Try again or contact support with the reference.',
    ],
  )
})
