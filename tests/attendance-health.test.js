import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { setTimeout as delay } from 'node:timers/promises'
import test from 'node:test'
import request from 'supertest'
import { createAttendanceGatewayApp } from '../backend/attendanceGateway.js'
import {
  applyAttendanceRuntimeIpc,
  probeHealthEndpoint,
  refreshAttendanceRuntime,
  resetAttendanceRuntimeForTest,
  setAttendanceHealthProbeForTest,
  verifyAttendanceReadyForLink,
} from '../backend/attendanceRuntime.js'

test('the public attendance gateway rejects malformed, oversized and invalid location requests', async () => {
  const gateway = request(createAttendanceGatewayApp())
  const health = await gateway.get('/health/attendance')
  assert.equal(health.status, 200)
  assert.equal(health.headers['cache-control'], 'no-store')
  assert.match(health.headers['content-security-policy'], /frame-ancestors 'none'/)
  assert.deepEqual(health.body, { status: 'ok', service: 'attendance-gateway' })

  const malformed = await gateway.post('/api/attendance/location').type('json').send('{')
  assert.equal(malformed.status, 400)
  assert.equal(malformed.body.error, 'Invalid JSON.')
  const oversized = await gateway
    .post('/api/attendance/context')
    .send({ token: 'x'.repeat(33 * 1024) })
  assert.equal(oversized.status, 413)
  const invalid = await gateway.post('/api/attendance/location').send({
    token: 'fixture-token-that-is-long-enough',
    lat: 91,
    lng: 181,
    accuracy: -1,
    timestamp: Date.now(),
  })
  assert.equal(invalid.status, 422)
  for (const field of ['lat', 'lng', 'accuracy'])
    assert.match(invalid.body.error, new RegExp(field))
})

test('health probes accept the gateway contract and reject unrelated or incomplete responses', async (t) => {
  const server = createServer((req, res) => {
    if (req.url === '/cut-off') {
      res.writeHead(200, { 'Content-Length': 500 })
      res.write('{"status":', () => res.destroy())
      return
    }
    if (req.url === '/slow') {
      res.writeHead(200, { 'Content-Length': 500 })
      res.write('{"status":')
      return
    }
    if (req.url === '/offline') res.statusCode = 503
    if (req.url === '/oversized')
      res.end(
        JSON.stringify({ status: 'ok', service: 'attendance-gateway', padding: 'x'.repeat(5000) }),
      )
    else if (req.url === '/malformed') res.end('not JSON')
    else if (req.url === '/unrelated')
      res.end(JSON.stringify({ status: 'ok', service: 'another-app' }))
    else res.end(JSON.stringify({ status: 'ok', service: 'attendance-gateway' }))
  }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => {
    server.closeAllConnections()
    return new Promise((resolve) => server.close(resolve))
  })
  const origin = 'http://127.0.0.1:' + server.address().port
  assert.equal((await probeHealthEndpoint(origin + '/ready')).ok, true)
  assert.match((await probeHealthEndpoint(origin + '/offline')).error, /HTTP 503/)
  assert.match((await probeHealthEndpoint(origin + '/malformed')).error, /Invalid JSON/)
  assert.match(
    (await probeHealthEndpoint(origin + '/unrelated')).error,
    /Unexpected health response/,
  )
  const incomplete = await Promise.race([
    probeHealthEndpoint(origin + '/cut-off', 250),
    delay(1000, { ok: null, error: 'Probe failed to settle' }, { ref: false }),
  ])
  assert.equal(incomplete.ok, false, incomplete.error)
  assert.match(incomplete.error, /closed before completion/)
  const oversized = await probeHealthEndpoint(origin + '/oversized')
  assert.equal(oversized.ok, false)
  assert.match(oversized.error, /too large/)
  const slow = await probeHealthEndpoint(origin + '/slow', 150)
  assert.equal(slow.ok, false)
  assert.match(slow.error, /Timed out/)
})

test('attendance readiness caches a probe and requires reconnect after managed tunnel failure', async (t) => {
  const previous = process.env.ATTENDANCE_PUBLIC_ORIGIN
  t.after(() => {
    process.env.ATTENDANCE_PUBLIC_ORIGIN = previous
    resetAttendanceRuntimeForTest()
  })
  const origin = 'https://sprint-fixture.trycloudflare.com'
  process.env.ATTENDANCE_PUBLIC_ORIGIN = origin
  const calls = []
  let publicHealthy = false
  setAttendanceHealthProbeForTest(async (url) => {
    calls.push(url)
    const ok = url.startsWith('http://127.0.0.1:') || publicHealthy
    return { ok, checkedAt: new Date().toISOString(), error: ok ? '' : 'Synthetic tunnel outage' }
  })
  const unavailable = await verifyAttendanceReadyForLink()
  assert.equal(unavailable.gatewayStatus, 'online')
  assert.equal(unavailable.tunnelStatus, 'disconnected')
  assert.equal(unavailable.mobileReady, false)
  assert.equal(unavailable.lastError, 'Synthetic tunnel outage')
  assert.equal((await refreshAttendanceRuntime()).mobileReady, false)
  assert.equal(calls.length, 2)

  applyAttendanceRuntimeIpc({ publicOrigin: origin, gatewayHealthy: true, tunnelConnected: false })
  assert.equal((await verifyAttendanceReadyForLink()).mobileReady, false)
  assert.equal(calls.length, 2)
  publicHealthy = true
  const connected = await refreshAttendanceRuntime({ force: true })
  assert.equal(connected.mobileReady, true)
  assert.equal(connected.tunnelStatus, 'connected')
  assert.equal(connected.lastError, '')
  assert.equal(calls.length, 4)
})
