# Testing and evidence

Run unit tests with `npm test`. Run MySQL-backed tests only with an explicit local schema ending in `_qa` or `_test`, then use `npm run db:qa` and `npm run test:integration`. `npm run test:browser` exercises Playwright against the isolated schema. `npm run test:accessibility` runs the browser accessibility path. `npm run build`, `npm run lint` and `npm run format:check` are independent checks.

The default unit harness disables live email, Gemini, Razorpay and WhatsApp credentials through `tests/offline.js`. `tests/qa.js` rejects the configured application schema and non-loopback database hosts. Integration fixtures use synthetic addresses, provider adapters and isolated workspaces. They do not prove delivery, real settlement, GPS presence or live provider availability.

The latest isolated serial report on 9 December 2026 passed 50/50 integration subtests across the agent security, autopilot, core workspace, operations, Razorpay, mail, upload, WhatsApp recovery and workforce suites. The current unit run passed 41/41. The first parallel integration run had two suite-level failures from shared mutable provider state, so the release command runs serially.

The latest reported combined run passed 91/91 tests and measured 78.59% lines, 69.99% branches and 78.30% functions across `backend/**/*.js`. This is an evidence report, not an arbitrary release threshold. A fresh `duespilot_final_qa` initialization and database-backed rerun in the current environment timed out at `127.0.0.1:3306`, so those commands remain a release blocker here until MySQL is available. Generated coverage, Playwright reports and recordings are ignored by Git.

A historical dependency check reported zero vulnerabilities from `npm audit` and `npm audit --omit=dev`; the current audit attempts are blocked by registry DNS failure as documented below. WhatsApp remains at `1.34.8`; compatibility was checked for `Client`, Puppeteer launch, browser path helpers, CJS `archiver`, `glob.sync` and `archiver-utils` expansion. The browser and accessibility reports above are fixture evidence, not live Gmail, WhatsApp, Razorpay or public deployment acceptance.

For the interactive evaluator path, use [docs/DEMO.md](DEMO.md). Demo sessions are created only through the server-side `/api/demo/enter` route, receive a fresh `businesses.demo=1` workspace, and are limited to read-only navigation plus explicitly simulated recovery actions. Demo verification must use the isolated QA schema; it must never target the owner’s schema or provider credentials.

`npm run benchmark` measures exact money and date helpers plus 100 loopback `/health/live` requests through the Express application and prints median and p95 milliseconds. It does not contact MySQL or external providers. `npm run lint:all` is the application-wide scan, while `npm run lint` is the fast maintained-harness gate.

## Current checkout verification — 2026-12-09

The most recent local run passed `npm test` (56 tests, zero failures), `npm run lint:all`, `npm run format:check`, `npm run build`, `git diff --check`, and `npm run check:frontend-secrets` on 9 generated assets. The build transformed 2,239 modules and reports a 513.03 kB largest-chunk warning.

An offline coverage run across `backend/**/*.js` passed its 56 unit tests and measured 23.89% lines, 63.78% branches, and 29.98% functions. This is not the complete DB-backed coverage result and remains below the requested coverage targets.

The latest local benchmark on Node.js 24.15.0 measured 100,000 money/date helper iterations at median 0.0592 ms and p95 0.0986 ms; 100 loopback `/health/live` requests measured median 0.6052 ms and p95 2.3511 ms, with zero errors. Treat this as a local microbenchmark, not a production load result.

Current `npm audit` and `npm audit --omit=dev` attempts failed because DNS could not resolve `registry.npmjs.org`; no vulnerability count is claimed. Database-backed commands remain blocked by MySQL timeout at `127.0.0.1:3306`. The supplied GitHub Actions run `48290241058` passed installation, Gitleaks, offline tests and app-wide lint, then failed formatting. README and evaluation evidence now pass locally; a remote rerun is still required.

A separate Playwright check served the freshly built application through Express with only anonymous auth-profile/config responses fixture-stubbed. Landing and signup navigation passed, the mobile menu exposed login/demo/workspace actions, and axe found zero violations or incomplete checks. The landing page had zero horizontal overflow at 320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 px and produced no browser page errors. This does not cover authenticated routes or prove the Demo workflow.

## WhatsApp acknowledgement race follow-up

The workforce integration now waits for persisted acknowledgement state and completion callbacks instead of sleeping 30 ms. Writes are serialized per business/message, database errors are logged, and regressions cover the Sent → Delivered → Read flow, duplicate Read, delayed Sent, and out-of-order Read/Sent/Delivered events. In this environment, `npm run db:qa` timed out connecting to `127.0.0.1:3306`; the fresh integration attempt reported 20 database-dependent failures, and the combined coverage run reported 56 passed / 20 failed. These results do not verify the ACK integration. Browser and accessibility suites were not run because coverage did not pass. Offline `npm test` passed 56/56; app-wide lint, formatting, and `git diff --check` passed.
