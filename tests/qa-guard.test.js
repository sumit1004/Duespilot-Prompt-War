import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import test from 'node:test'

function startQa(schema, host) {
  return spawnSync(
    process.execPath,
    [
      '--import',
      './tests/qa.js',
      '--input-type=module',
      '-e',
      `import { getDatabaseConfig, pool } from './backend/db.js';
      const {host, database, socketPath, ssl, allowPublicKeyRetrieval} = getDatabaseConfig();
      console.log(JSON.stringify({host, database, socketPath, ssl, allowPublicKeyRetrieval}));
      await pool.end();`,
    ],
    {
      cwd: new URL('../', import.meta.url),
      encoding: 'utf8',
      timeout: 5000,
      env: {
        ...process.env,
        DB_NAME: schema,
        DB_HOST: host,
        DB_SOCKET_PATH: '/unused/fixture.sock',
        DB_SSL: 'true',
        DB_SERVER_PUBLIC_KEY_FILE: '/unused/fixture.pem',
      },
    },
  )
}

test('QA config passes the normalized loopback host to mysql2 and clears alternate transports', () => {
  const child = startQa('duespilot_final_qa', '  LOCALHOST  ')
  assert.ifError(child.error)
  assert.equal(child.status, 0, child.stderr)
  assert.deepEqual(JSON.parse(child.stdout), {
    host: 'localhost',
    database: 'duespilot_final_qa',
    allowPublicKeyRetrieval: true,
  })
})

test('QA refuses missing schemas, unapproved names, empty hosts and non-loopback hosts', () => {
  for (const [schema, host] of [
    ['', '127.0.0.1'],
    ['duespilot', '127.0.0.1'],
    ['duespilot_final_qa', ''],
    ['duespilot_final_qa', 'mysql.example.invalid'],
  ]) {
    const child = startQa(schema, host)
    assert.ifError(child.error)
    assert.equal(child.status, 1)
    assert.match(child.stderr, /Select an explicit local DB_NAME/)
    assert.equal(child.stdout, '')
  }
})
