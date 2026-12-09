import assert from 'node:assert/strict'
import { randomBytes, randomUUID } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import test, { after } from 'node:test'
import cron from 'node-cron'
import request from 'supertest'
import { env, one, pool, query, tx } from '../backend/db.js'
import { shiftDate, today } from '../backend/domain.js'
import { processDue, startJobs } from '../backend/jobs.js'
import { recordPayment } from '../backend/ledger.js'
import { getPollingWorkerState, setRazorpayClientFactory } from '../backend/razorpay.js'
import { createApp } from '../backend/server.js'
import { initialize } from '../backend/scripts/init.js'
import { workspace } from '../backend/workspace.js'

after(() => pool.end())

test('liveness remains available during a database outage and readiness recovers', async (t) => {
  const http = request(createApp())
  const execute = pool.execute.bind(pool)
  let available = true
  t.mock.method(pool, 'execute', (sql, ...args) => {
    if (sql === 'SELECT 1' && !available) {
      return Promise.reject(
        Object.assign(new Error('Private synthetic database detail'), { code: 'ETIMEDOUT' }),
      )
    }
    return execute(sql, ...args)
  })
  const ready = () => http.get('/health/ready')
  assert.deepEqual((await ready()).body, { status: 'ready', database: 'connected' })
  available = false
  const live = await http.get('/health/live')
  assert.equal(live.status, 200)
  assert.deepEqual(live.body, { status: 'up' })
  const failed = await ready()
  assert.equal(failed.status, 500)
  assert.equal(failed.body.error, 'Request failed. Check the database connection.')
  const attendance = await http.get('/health/attendance')
  assert.equal(attendance.status, 503)
  assert.equal(attendance.body.status, 'unavailable')
  available = true
  assert.equal((await ready()).status, 200)
  assert.equal((await http.get('/health/attendance')).body.status, 'ok')
})

async function fixture(t) {
  const owner = await tx((db) =>
    workspace(db, {
      name: 'Scheduler QA',
      business: 'Scheduler QA',
      email: randomUUID() + '@example.invalid',
      hash: 'password-disabled-fixture',
      passwordEnabled: false,
    }),
  )
  t.after(() => query('DELETE FROM users WHERE id=?', [owner.user]))
  const buyer = await query('INSERT INTO buyers(business_id,name,email) VALUES(?,?,?)', [
    owner.b,
    'Synthetic buyer',
    'buyer@example.invalid',
  ])
  return { ...owner, buyer: buyer.insertId }
}

async function invoice(
  owner,
  number,
  { due = shiftDate(today(), -5), paid = '0.00', paused = false } = {},
) {
  const row = await query(
    'INSERT INTO invoices(business_id,buyer_id,number,issued,due,total,opening_paid,notes,paused) VALUES(?,?,?,?,?,?,?,?,?)',
    [owner.b, owner.buyer, number, shiftDate(today(), -30), due, '100.01', paid, '', paused],
  )
  return row.insertId
}

test('running the initializer twice preserves synthetic workspace data, schema and views', async (t) => {
  const owner = await fixture(t)
  const id = await invoice(owner, 'PRESERVE-QA', { paid: '20.02' })
  const schema = () =>
    query(
      'SELECT TABLE_NAME,TABLE_TYPE FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA=DATABASE() ORDER BY TABLE_NAME',
    )
  const before = await schema()
  for (let run = 0; run < 2; run++) {
    const info = await initialize()
    assert.equal(info.database, process.env.DB_NAME)
    assert.deepEqual(await schema(), before)
    assert.deepEqual(
      await one('SELECT number,total,opening_paid FROM invoices WHERE business_id=? AND id=?', [
        owner.b,
        id,
      ]),
      { number: 'PRESERVE-QA', total: '100.01', opening_paid: '20.02' },
    )
    assert.equal(
      (
        await one('SELECT outstanding FROM live_invoice_balances WHERE business_id=? AND id=?', [
          owner.b,
          id,
        ])
      ).outstanding,
      '79.99',
    )
  }
})

function captureSchedule(t) {
  let tick
  const stop = t.mock.fn()
  t.mock.method(cron, 'schedule', (_expression, callback) => {
    tick = callback
    return { stop }
  })
  return { tick: () => tick(), stop }
}

function enableFixturePolling(t, businessId) {
  const values = {
    RAZORPAY_ENABLED: 'true',
    RAZORPAY_WORKSPACE_ID: String(businessId),
    RAZORPAY_KEY_ID: 'rzp_test_' + randomBytes(8).toString('hex'),
    RAZORPAY_KEY_SECRET: randomBytes(24).toString('hex'),
    RAZORPAY_POLLING_ENABLED: 'true',
    RAZORPAY_RECONCILIATION_INTERVAL_SECONDS: '11',
  }
  const original = Object.fromEntries(Object.keys(values).map((key) => [key, env[key]]))
  Object.assign(env, values)
  t.after(() => {
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete env[key]
      else env[key] = value
    }
    setRazorpayClientFactory(null)
  })
}

async function waitFor(predicate) {
  const deadline = Date.now() + 3000
  while (Date.now() < deadline) {
    if (await predicate()) return
    await delay(20)
  }
  assert.fail('Timed out waiting for scheduler state: ' + JSON.stringify(getPollingWorkerState()))
}

test('immediate scheduler shutdown prevents delayed payment timer registration', async (t) => {
  const owner = await fixture(t)
  const schedule = captureSchedule(t)
  enableFixturePolling(t, owner.b)
  setRazorpayClientFactory(() => assert.fail('Payment client initialized after shutdown'))
  const registered = []
  const setInterval = globalThis.setInterval
  t.mock.method(globalThis, 'setInterval', (callback, ms, ...args) => {
    if (ms === 11000) {
      registered.push(ms)
      // A leaked timer is visible to this assertion without running it.
      return null
    }
    return setInterval(callback, ms, ...args)
  })
  const setTimeout = globalThis.setTimeout
  t.mock.method(globalThis, 'setTimeout', (callback, ms, ...args) => {
    if (ms === 1500) {
      registered.push(ms)
      return null
    }
    return setTimeout(callback, ms, ...args)
  })
  await startJobs().stop()
  assert.equal(schedule.stop.mock.callCount(), 1)
  assert.deepEqual(registered, [])
  assert.equal(getPollingWorkerState().running, false)
})

test(
  'payment polling retries a failed cycle, prevents overlap and drains before shutdown',
  { timeout: 10000 },
  async (t) => {
    const owner = await fixture(t)
    const other = await fixture(t)
    const schedule = captureSchedule(t)
    enableFixturePolling(t, owner.b)
    const secondPoll = Promise.withResolvers()
    const releasePoll = Promise.withResolvers()
    let attempts = 0
    const execute = pool.execute.bind(pool)
    t.mock.method(pool, 'execute', async (sql, args) => {
      if (sql === 'SELECT id FROM businesses WHERE id=? AND demo=0' && args[0] === owner.b) {
        attempts++
        if (attempts === 1)
          throw new Error('Synthetic database interruption ' + env.RAZORPAY_KEY_SECRET)
        if (attempts === 2) {
          secondPoll.resolve()
          await releasePoll.promise
        }
      }
      return execute(sql, args)
    })
    let recurringPoll
    const setInterval = globalThis.setInterval
    t.mock.method(globalThis, 'setInterval', (callback, ms, ...args) => {
      if (ms === 11000) {
        recurringPoll = callback
        return null
      }
      return setInterval(callback, ms, ...args)
    })
    let clients = 0
    setRazorpayClientFactory(() => {
      clients++
      return {}
    })
    const jobs = startJobs()
    try {
      await waitFor(
        () => getPollingWorkerState().lastError === 'Synthetic database interruption [redacted]',
      )
      assert.equal(getPollingWorkerState().activePoll, false)
      recurringPoll()
      await secondPoll.promise
      assert.equal(getPollingWorkerState().activePoll, true)
      recurringPoll()
      assert.equal(attempts, 2)
      let stopped = false
      const shutdown = jobs.stop().then(() => {
        stopped = true
      })
      // Allow shutdown to reach cron.stop before inspecting the still blocked poll.
      await waitFor(() => schedule.stop.mock.callCount() === 1)
      assert.equal(stopped, false)
      recurringPoll()
      releasePoll.resolve()
      await shutdown
      const finalState = getPollingWorkerState()
      assert.equal(finalState.running, false)
      assert.equal(finalState.activePoll, false)
      assert.equal(finalState.nextTickAt, null)
      assert.equal(finalState.lastError, '')
      assert.equal(clients, 1)
      assert.equal(
        (await one('SELECT polling_status FROM payment_settings WHERE business_id=?', [owner.b]))
          .polling_status,
        'Active',
      )
      assert.equal(
        (
          await one('SELECT last_poll_attempt_at FROM payment_settings WHERE business_id=?', [
            other.b,
          ])
        ).last_poll_attempt_at,
        null,
      )
    } finally {
      releasePoll.resolve()
      await jobs.stop()
    }
  },
)

test('scheduled recovery persists eligibility and missed promises without duplicate execution', async (t) => {
  const owner = await fixture(t)
  const due = today()
  const tomorrow = shiftDate(due, 1)
  const upcoming = shiftDate(due, 5)
  const paid = await invoice(owner, 'PAID', { paid: '100.01' })
  const paused = await invoice(owner, 'PAUSED', { paused: true })
  const future = await invoice(owner, 'FUTURE', { due: upcoming })
  const eligible = await invoice(owner, 'ELIGIBLE')
  const commitment = await invoice(owner, 'COMMITMENT')
  const disputed = await invoice(owner, 'DISPUTED')
  async function schedule(id, kind, date) {
    await query(
      'INSERT INTO followup_tasks(business_id,invoice_id,kind,due,detail,task_key) VALUES(?,?,?,?,?,?)',
      [owner.b, id, kind, date, 'QA job fixture', 'qa:' + kind],
    )
  }
  for (const id of [paid, paused, eligible, disputed]) await schedule(id, 'Reminder', due)
  await schedule(future, 'Reminder', upcoming)
  await schedule(disputed, 'Dispute', due)
  await schedule(commitment, 'Commitment', due)
  await query(
    'INSERT INTO payment_commitments(business_id,invoice_id,amount,promised_on) VALUES(?,?,?,?)',
    [owner.b, commitment, '100.01', shiftDate(due, -1)],
  )
  const reminder = (id) =>
    one(
      "SELECT state,due FROM followup_tasks WHERE business_id=? AND invoice_id=? AND kind='Reminder'",
      [owner.b, id],
    )
  await query('UPDATE business_settings SET active=0 WHERE business_id=?', [owner.b])
  await processDue(owner.b)
  assert.deepEqual(await reminder(eligible), { state: 'Pending', due })
  await query('UPDATE business_settings SET active=1 WHERE business_id=?', [owner.b])
  await processDue(owner.b)
  await processDue(owner.b)
  assert.deepEqual(await reminder(paid), { state: 'Cancelled', due })
  assert.deepEqual(await reminder(paused), { state: 'Pending', due: tomorrow })
  assert.deepEqual(await reminder(disputed), { state: 'Pending', due: tomorrow })
  assert.deepEqual(await reminder(future), { state: 'Pending', due: upcoming })
  assert.equal(
    (
      await one('SELECT state FROM payment_commitments WHERE business_id=? AND invoice_id=?', [
        owner.b,
        commitment,
      ])
    ).state,
    'Missed',
  )
  const commitmentTasks = await query(
    'SELECT kind,state FROM followup_tasks WHERE business_id=? AND invoice_id=? ORDER BY id',
    [owner.b, commitment],
  )
  assert.deepEqual(commitmentTasks, [
    { kind: 'Commitment', state: 'Completed' },
    { kind: 'Missed commitment', state: 'Pending' },
  ])
  assert.deepEqual(
    await query('SELECT invoice_id,trigger_name FROM agent_runs WHERE business_id=?', [owner.b]),
    [{ invoice_id: eligible, trigger_name: 'Scheduled' }],
  )
})

test(
  'a recovery tick marks interrupted analysis for review once and rejects overlap',
  { timeout: 10000 },
  async (t) => {
    const owner = await fixture(t)
    const schedule = captureSchedule(t)
    const id = await invoice(owner, 'INTERRUPTED')
    const mail = await query(
      "INSERT INTO emails(business_id,invoice_id,direction,transport,address,subject,body,message_id,analysis) VALUES(?,?,'Incoming','Simulated','buyer@example.invalid','Buyer reply','I need more time',?,'Pending')",
      [owner.b, id, randomUUID()],
    )
    await query(
      "INSERT INTO agent_runs(business_id,invoice_id,trigger_name,state,email_id,updated_at) VALUES(?,?,'Reply','Running',?,DATE_SUB(UTC_TIMESTAMP(),INTERVAL 21 MINUTE))",
      [owner.b, id, mail.insertId],
    )

    const scanning = Promise.withResolvers()
    const release = Promise.withResolvers()
    const execute = pool.execute.bind(pool)
    let scans = 0
    t.mock.method(pool, 'execute', async (sql, parameters) => {
      if (sql.startsWith("UPDATE agent_runs SET state='Failed',summary='Interrupted run.")) {
        scans++
        if (scans === 1) {
          scanning.resolve()
          await release.promise
        }
      }
      if (sql === 'SELECT id,mailbox,demo FROM businesses WHERE demo=0') {
        return execute('SELECT id,mailbox,demo FROM businesses WHERE demo=0 AND id=?', [owner.b])
      }
      return execute(sql, parameters)
    })
    const jobs = startJobs()
    try {
      const first = schedule.tick()
      await scanning.promise
      await schedule.tick()
      assert.equal(scans, 1)
      release.resolve()
      await first
      await schedule.tick()
      assert.equal(scans, 2)
      assert.equal(
        (await one('SELECT state FROM agent_runs WHERE email_id=?', [mail.insertId])).state,
        'Failed',
      )
      assert.equal(
        (await one('SELECT analysis FROM emails WHERE id=?', [mail.insertId])).analysis,
        'Review',
      )
      assert.deepEqual(
        await query('SELECT kind,state FROM followup_tasks WHERE business_id=? AND invoice_id=?', [
          owner.b,
          id,
        ]),
        [{ kind: 'Clarification', state: 'Pending' }],
      )
    } finally {
      release.resolve()
      await jobs.stop()
    }
    await schedule.tick()
    assert.equal(scans, 2, 'a tick delivered after shutdown cannot start a scan')
  },
)

test('rolling back a receipt restores the exact balance, commitment and audit trail', async (t) => {
  const owner = await fixture(t)
  const id = await invoice(owner, 'ROLLBACK')
  await query(
    'INSERT INTO payment_commitments(business_id,invoice_id,amount,promised_on) VALUES(?,?,?,?)',
    [owner.b, id, '100.01', today()],
  )
  const payment = {
    amount: '100.01',
    confirmed: true,
    paid_on: today(),
    method: 'Bank transfer',
    request_key: randomUUID(),
    receipt: { name: 'receipt.pdf', mime: 'application/pdf', bytes: Buffer.from('%PDF-fixture') },
  }
  await assert.rejects(
    tx(async (db) => {
      const paid = await recordPayment(db, owner.b, id, payment)
      assert.equal(paid.outstanding, '0.00')
      throw Error('Synthetic transaction failure after receipt recording')
    }),
    /Synthetic transaction failure/,
  )

  const balance = await one(
    'SELECT outstanding FROM live_invoice_balances WHERE business_id=? AND id=?',
    [owner.b, id],
  )
  assert.equal(balance.outstanding, '100.01')
  for (const table of ['payments', 'documents', 'agent_actions']) {
    assert.equal(
      (
        await one('SELECT COUNT(*) n FROM ' + table + ' WHERE business_id=? AND invoice_id=?', [
          owner.b,
          id,
        ])
      ).n,
      0,
      table,
    )
  }
  assert.equal(
    (
      await one('SELECT state FROM payment_commitments WHERE business_id=? AND invoice_id=?', [
        owner.b,
        id,
      ])
    ).state,
    'Promised',
  )
  const retried = await tx((db) => recordPayment(db, owner.b, id, payment))
  assert.equal(retried.outstanding, '0.00')
  assert.equal(
    (
      await one('SELECT COUNT(*) n FROM payments WHERE business_id=? AND request_key=?', [
        owner.b,
        payment.request_key,
      ])
    ).n,
    1,
  )
})
