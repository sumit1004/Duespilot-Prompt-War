import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import test, { after } from 'node:test'
import { one, pool, query, tx } from '../backend/db.js'
import { shiftDate, today } from '../backend/domain.js'
import { processDue } from '../backend/jobs.js'
import { initialize } from '../backend/scripts/init.js'
import { workspace } from '../backend/workspace.js'

after(() => pool.end())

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
