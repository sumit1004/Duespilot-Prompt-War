import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { env, query, pool } from '../backend/db.js'
import { createApp } from '../backend/server.js'
import { auditPage, observeRequests } from './accessibility.js'
if (!/_(qa|test)$/.test(process.env.DB_NAME || ''))
  throw Error('Set DB_NAME to a dedicated schema ending in _qa or _test before running this suite.')
// Use a separate local HTTP server, real MySQL, and deterministic offline integration configuration.
env.GEMINI_API_KEY = ''
env.LIVE_EMAIL_ENABLED = 'false'
env.RAZORPAY_ENABLED = 'false'
env.RAZORPAY_WORKSPACE_ID = '2147483647'
const server = createApp().listen(0, '127.0.0.1')
await new Promise((ok) => server.once('listening', ok))
const origin = 'http://127.0.0.1:' + server.address().port
env.FRONTEND_URL = origin
const executable =
  process.env.BROWSER_PATH ||
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ].find(existsSync)
let browser, signupEmail, diagnosticPage, diagnosticContext
try {
  browser = await chromium.launch({ executablePath: executable, headless: true })
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  })
  diagnosticContext = context
  await context.tracing.start({ screenshots: true, snapshots: true, sources: true })
  const page = await context.newPage()
  diagnosticPage = page
  const errors = []
  observeRequests(page, errors)
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  const capture = process.env.CAPTURE_TEST_IMAGES === 'true'
  if (capture) await mkdir('test-results', { recursive: true })
  for (const path of ['/login', '/attendance', '/payment/status']) {
    await page.goto(origin + path)
    await page.waitForLoadState('networkidle')
    const pageHeading = page.getByRole('main').getByRole('heading', { level: 1 })
    assert.equal(await pageHeading.count(), 1, `${path} has one page heading`)
    await pageHeading.waitFor()
    await auditPage(page, path, errors)
    if (path === '/login') {
      const google = page.getByRole('button', { name: 'Continue with Google' })
      await google.waitFor()
      const config = await (await page.request.get(origin + '/api/auth/google/config')).json()
      if (!config.configured) {
        await page.getByText(/Google sign-in setup required/i).waitFor()
        assert.equal(
          await google.isDisabled(),
          true,
          'missing Firebase configuration disables Google only',
        )
      } else assert.equal(await google.isDisabled(), false, 'configured Google sign-in is usable')
    }
  }
  await page.goto(origin)
  await page.getByRole('heading', { name: /Less chasing/ }).waitFor()
  const landingHeadings = await page
    .locator('main h1, main h2, main h3')
    .evaluateAll((nodes) => nodes.map((node) => Number(node.tagName.slice(1))))
  for (let index = 1; index < landingHeadings.length; index += 1) {
    assert.ok(
      landingHeadings[index] <= landingHeadings[index - 1] + 1,
      `landing heading order skips a level at index ${index}`,
    )
  }
  await page.setViewportSize({ width: 390, height: 844 })
  const landingMenu = page.locator('.mobile-menu')
  await landingMenu.click()
  assert.equal(await landingMenu.getAttribute('aria-expanded'), 'true')
  await page.getByRole('navigation').getByRole('link', { name: 'Features' }).waitFor()
  await page.getByRole('navigation').getByRole('link', { name: 'Log in' }).waitFor()
  await page.getByRole('navigation').getByRole('button', { name: 'Explore Demo' }).waitFor()
  await page.getByRole('navigation').getByRole('link', { name: 'Create Workspace' }).waitFor()
  await page.getByRole('button', { name: 'Close navigation' }).click()
  assert.equal(
    await page.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded'),
    'false',
  )
  await page.setViewportSize({ width: 1440, height: 1000 })
  if (capture) await page.screenshot({ path: 'test-results/landing.png' })
  await auditPage(page, 'landing', errors)
  await page
    .locator('.hero-buttons')
    .getByRole('link', { name: 'Create Workspace', exact: true })
    .click()
  signupEmail = randomUUID() + '@example.invalid'
  await page.getByLabel('Full name').fill('Browser Owner')
  await auditPage(page, 'signup', errors)
  await page.getByLabel('Business name').fill('Browser Business')
  await page.getByLabel('Email address').fill(signupEmail)
  await page.locator('input[name=password]').fill('DemoPass32095')
  await page.getByLabel('Confirm password').fill('DemoPass32095')
  await Promise.all([
    page.waitForURL('**/app/overview'),
    page.getByRole('button', { name: 'Create workspace' }).click(),
  ])
  const phase = process.argv[2] || 'after'
  const dest = 'test-results/redesign/' + phase
  if (capture) await mkdir(dest, { recursive: true })
  const paths = [
    'overview',
    'invoices',
    'inbox',
    'recovery',
    'workforce/workers',
    'workforce/tasks',
    'workforce/attendance',
    'workforce/payroll',
    'workforce/notifications',
    'copilot',
    'cash-flow',
    'reports',
    'activity',
    'settings',
  ]
  if (phase === 'after')
    paths.push(
      'impact',
      ...['integrations', 'automation', 'attendance', 'owner', 'reports', 'account'].map(
        (t) => 'settings/' + t,
      ),
    )
  for (const route of paths) {
    await page.goto(origin + '/app/' + route)
    await page.waitForLoadState('networkidle')
    if (capture) await page.screenshot({ path: dest + '/' + route.replace('/', '-') + '.png' })
    await auditPage(page, route, errors)
    if (phase === 'after') {
      if (route === 'settings/integrations') {
        await page.getByRole('heading', { name: 'Connect Google Workspace' }).waitFor()
        for (const label of ['Google Sheets', 'Google Drive', 'Google Calendar', 'Google Docs'])
          await page.getByText(label, { exact: true }).waitFor()
        await page.getByRole('heading', { name: 'Google Maps' }).waitFor()
      }
      if (route === 'copilot') {
        const voiceControl = page.getByRole('button', {
          name: 'Speak, start voice recording',
          exact: true,
        })
        await voiceControl.waitFor()
        assert.equal((await voiceControl.innerText()).trim(), 'Speak')
      }
      if (route === 'settings/integrations') {
        for (const label of ['Gmail actions', 'Gemini AI actions', 'WhatsApp actions']) {
          // Use the native disclosure element, whose role varies by browser.
          const actionsControl = page.locator('summary').and(page.getByText(label, { exact: true }))
          await actionsControl.waitFor()
          assert.equal((await actionsControl.innerText()).trim(), label)
          const disclosureOpen = () => actionsControl.evaluate((el) => el.parentElement.open)
          assert.equal(await disclosureOpen(), false, label)
          await actionsControl.press('Enter')
          assert.equal(await disclosureOpen(), true, label)
          await actionsControl.press('Space')
          assert.equal(await disclosureOpen(), false, label)
        }
      }
      if (route === 'reports')
        for (const label of ['Export to Sheets', 'Save to Drive', 'Export to Docs'])
          await page.getByRole('button', { name: label }).waitFor()
      if (route === 'settings/account')
        await page.getByRole('button', { name: 'Continue with Google to link' }).waitFor()
      if (route === 'workforce/workers') {
        await page.getByRole('button', { name: /Import Excel/ }).click()
        await page.getByRole('button', { name: 'Import workers from Google Sheets' }).waitFor()
        await page.getByRole('button', { name: 'Close dialog' }).click()
      }
      assert.equal(await page.locator('.dp-nav a[aria-current=page]').count(), 1, route)
      assert.equal(await page.locator('.dp-nav a').count(), 6)
      for (const width of [1440, 1280, 1024, 768, 414, 390, 375, 360, 320]) {
        await page.setViewportSize({ width, height: 900 })
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
        if (extra > 1) errors.push(route + ' overflow ' + width + ': ' + extra)
        if (capture && width === 390)
          await page.screenshot({ path: dest + '/' + route.replace('/', '-') + '-mobile.png' })
        if (width === 390 && route === 'overview') {
          const menu = page.getByRole('button', { name: 'Open navigation' })
          await menu.focus()
          await page.keyboard.press('Enter')
          const dialog = page.getByRole('dialog', { name: 'Workspace menu' })
          await dialog.waitFor()
          await page.keyboard.press('Tab')
          assert.ok(await dialog.evaluate((el) => el.contains(document.activeElement)))
          await auditPage(page, 'mobile navigation', errors)
          await page.keyboard.press('Escape')
          await dialog.waitFor({ state: 'hidden' })
          assert.ok(await menu.evaluate((el) => el === document.activeElement))
        }
      }
      await page.setViewportSize({ width: 1440, height: 1000 })
    }
    console.log(route, await page.locator('h1').allTextContents())
  }
  if (phase === 'after') {
    await page.getByRole('link', { name: 'Workforce', exact: true }).click()
    await page.getByRole('link', { name: 'Tasks', exact: true }).click()
    await page.reload()
    await page.getByRole('link', { name: 'Tasks', exact: true }).waitFor()
    await page.goBack()
    assert.match(page.url(), /workforce(\/workers)?$/)
    await page.goForward()
    assert.match(page.url(), /workforce\/tasks/)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(origin + '/app/invoices')
  await page.getByRole('heading', { name: 'Invoices', exact: true }).waitFor()
  await page.getByRole('button', { name: 'Add Invoice' }).click()
  const uploadDialog = page.getByRole('dialog', { name: 'Upload invoices' })
  await uploadDialog.waitFor()
  const photoButton = uploadDialog.getByRole('button', { name: /Scan Invoice \/ Upload Photo/ })
  assert.equal(await photoButton.isVisible(), true, 'invoice photo action is visible')
  const photoInput = uploadDialog.getByLabel('Take or choose an invoice photo')
  assert.match(await photoInput.getAttribute('accept'), /image\/jpeg.*image\/png.*image\/webp/)
  assert.equal(await photoInput.getAttribute('capture'), 'environment')
  await uploadDialog.getByRole('button', { name: 'Import from Google Sheets' }).waitFor()
  await uploadDialog.getByRole('button', { name: 'Import from Google Drive' }).waitFor()
  await photoInput.setInputFiles({
    name: 'invoice-photo.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNg2BLwHwADwAIEYvoaEgAAAABJRU5ErkJggg==',
      'base64',
    ),
  })
  const photoPreview = uploadDialog.getByRole('img', { name: 'Preview of invoice-photo.png' })
  await photoPreview.waitFor()
  await photoPreview.evaluate((image) => image.decode())
  assert.ok(
    (await photoPreview.evaluate((image) => image.naturalWidth)) > 0,
    'invoice photo preview decodes successfully',
  )
  await uploadDialog
    .getByText(/Image scanning is unavailable; enter and confirm the invoice details manually/i)
    .waitFor()
  const total = uploadDialog.getByRole('textbox', { name: 'Total amount row 1' })
  assert.equal(await total.inputValue(), '', 'missing image amounts stay blank for review')
  assert.equal(
    await uploadDialog.getByRole('button', { name: /Import 0 invoices/ }).isDisabled(),
    true,
    'unreviewed image data cannot be imported',
  )
  await uploadDialog.getByRole('button', { name: 'Remove invoice-photo.png' }).click()
  await photoButton.waitFor()
  await page.setViewportSize({ width: 1440, height: 1000 })
  assert.deepEqual(errors, [])
} catch (error) {
  console.error(
    `UI redesign browser test failed at ${diagnosticPage?.url() || '(no page URL available)'}:\n${error?.stack || error}`,
  )
  try {
    await mkdir('artifacts', { recursive: true })
  } catch (diagnosticError) {
    console.error(
      `Accessibility artifact directory could not be created: ${diagnosticError?.message || diagnosticError}`,
    )
  }
  try {
    if (diagnosticPage && !diagnosticPage.isClosed()) {
      await diagnosticPage.screenshot({
        path: 'artifacts/ui-redesign-failure.png',
        fullPage: true,
      })
    }
  } catch (diagnosticError) {
    console.error(
      `Accessibility failure screenshot was unavailable: ${diagnosticError?.message || diagnosticError}`,
    )
  }
  try {
    await diagnosticContext?.tracing.stop({ path: 'artifacts/ui-redesign-failure.zip' })
  } catch (diagnosticError) {
    console.error(
      `Accessibility trace was unavailable: ${diagnosticError?.message || diagnosticError}`,
    )
  }
  throw error
} finally {
  await browser?.close().catch(() => {})
  await new Promise((ok) => server.close(() => ok()))
  if (signupEmail) await query('DELETE FROM users WHERE email=?', [signupEmail]).catch(() => {})
  await pool.end().catch(() => {})
}
