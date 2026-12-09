# PromptWars Evaluation Evidence

## Challenge

**Challenge 1 — Autonomous Systems: Build an AI Agent That Gets Things Done.**

DuesPilot is a business operations agent for receivables and workforce workflows. Its intended loop is observe → evaluate policy → plan → execute authorized actions → verify outcomes → adapt or escalate. Buyer claims do not settle balances; payment provider verification and ledger updates remain separate steps. Demo provider effects are simulated and do not establish live delivery or settlement.

## Architecture and agent loop

```mermaid
flowchart LR
  Web[React workspace] --> API[Express API, session and CSRF]
  API --> Policy[Workspace authorization and approval policy]
  Policy --> Agent[Deterministic handlers or bounded Gemini reasoning]
  Agent --> Tools[Allowlisted Gmail, WhatsApp, invoice, task and payment tools]
  Tools --> Verify[Provider callbacks, replies and business-state checks]
  Verify --> DB[(MySQL business ledger and activity)]
  Verify --> Next[Next action or owner review]
  Next --> Agent
```

```mermaid
sequenceDiagram
  participant Trigger as Schedule or incoming event
  participant Agent as DuesPilot agent
  participant Policy as Workspace policy
  participant Provider as Authorized provider
  participant Ledger as MySQL ledger
  participant Owner as Workspace owner
  Trigger->>Agent: New overdue invoice or buyer reply
  Agent->>Agent: Read invoice and conversation context
  Agent->>Policy: Check eligibility, consent and approval rules
  Policy-->>Agent: Allow, require approval, or block
  alt Authorized action
    Agent->>Provider: Send approved follow-up or create payment link
    Provider-->>Agent: Delivery or provider result
    Agent->>Ledger: Persist action and verification evidence
    Ledger-->>Agent: Current balance and next due action
    Agent->>Agent: Adapt schedule or stop on verified settlement
  else Ambiguous or sensitive action
    Agent->>Owner: Create review item with a concise reason
  end
```

The diagrams describe the implemented architecture and intended control flow. External provider delivery, real account authorization, and public deployment still require owner configuration and live verification.

## Evaluation evidence

| Parameter                   | Concrete implementation                                                                                                                                                                    | Source and automated evidence                                                                                                       | Fresh measurement                                                                                                                                                                        | Remaining limitation                                                                                                                                                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code Quality                | Application-wide ESLint, Prettier, production build, additive schema migrations and focused regressions.                                                                                   | `package.json`; `.github/workflows/ci.yml`; `tests/locks-and-startup.test.js`; `tests/google-integrations.test.js`.                 | `npm run lint:all`, `npm run format:check` and `npm run build` passed on 2026-12-09; 2,239 modules transformed.                                                                          | Build warns that the largest minified JS chunk is 513.18 kB. These changes are local and uncommitted.                                                                                                                           |
| Security                    | Workspace-scoped sessions, CSRF/origin protections, strict proxy trust, verified payment callbacks, upload validation, encrypted OAuth tokens and provider-isolated tests.                 | `backend/auth.js`, `backend/server.js`, `backend/googleWorkspace.js`, `backend/razorpay.js`, `backend/files.js`; `tests/*.test.js`. | 56/56 offline unit tests passed; frontend marker scan passed on 9 assets; `npm audit` and `npm audit --omit=dev` each reported 0 vulnerabilities.                                        | Gitleaks history scan is configured in CI but was not rerun locally or on GitHub in this verification. No independent penetration test was performed.                                                                           |
| Efficiency                  | Deterministic fast paths avoid unnecessary model calls; benchmark separates helper timing from loopback HTTP health timing.                                                                | `backend/agent.js`, `backend/operations.js`, `tests/benchmark.js`.                                                                  | 100,000 money/date helper iterations: median 0.0313 ms, p95 0.0552 ms; 100 health requests: median 0.4010 ms, p95 4.0081 ms; zero errors.                                                | Local microbenchmark only, without MySQL load, concurrent users, external providers or a before/after comparison.                                                                                                               |
| Testing                     | Offline unit tests, isolated-DB integration tests, Playwright workflows, axe route checks, coverage and benchmark.                                                                         | `tests/`, `tests/qa.js`, `.github/workflows/ci.yml`.                                                                                | Unit: 56/56; integration: 52/52; combined: 108/108. Backend coverage: 77.88% lines, 70.77% branches, 76.48% functions across `backend/**/*.js`. Browser and accessibility suites passed. | Coverage remains below targets (95% lines/functions, 90% branches). This is local evidence; GitHub Actions has not been rerun.                                                                                                  |
| Accessibility               | Semantic controls, responsive navigation, reduced-motion support and Playwright/axe checks across public and authenticated routes.                                                         | `tests/accessibility.js`, `tests/ui-redesign.js`, `frontend/src/styles.css`.                                                        | Full accessibility run passed with 0 automated axe violations across audited routes, including workers, payroll, integrations and Copilot.                                               | Axe reports three `label-content-name-mismatch` manual-review notices for integration overflow summaries; they are not confirmed violations, and accessible names include visible `•••`. No screen-reader review was performed. |
| Problem Statement Alignment | Observe overdue invoices/replies, evaluate policy, execute authorized actions, record outcomes, adapt or escalate; Demo uses isolated synthetic workspaces and simulated provider effects. | `backend/agent.js`, `backend/whatsappRecovery.js`, `backend/operations.js`, `backend/demo.js`, `docs/DEMO.md`, `tests/browser.js`.  | Browser suite passed, including Demo entry, isolated peer workflow, simulated recovery, exit, session restoration and tenant-isolation assertions.                                       | Demo provider effects are simulated. This does not prove live email, WhatsApp, payment settlement or third-party provider delivery.                                                                                             |

## Service status

| Service                                                  | Status in source                                                                                        | Configuration or live-verification limit                                                                  |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Gemini reasoning and image extraction                    | Existing implementation retained; offline tests disable provider access.                                | Live requests require owner API credentials and are not part of automated CI.                             |
| Gmail SMTP/IMAP                                          | Existing integration retained.                                                                          | Live delivery and inbox synchronization require owner-authorized mail configuration.                      |
| Firebase Authentication                                  | Implemented with web client and server-side token verification; fixture tested.                         | Firebase project, web app and Admin SDK configuration required.                                           |
| Google Workspace OAuth, Sheets, Drive, Calendar and Docs | Shared OAuth and service routes/UI are implemented; crypto and formula-safety fixtures pass.            | Google OAuth client, APIs, scopes, redirect URI and token-encryption key required for live authorization. |
| Google Maps                                              | Attendance map and integration status UI implemented.                                                   | Restricted Maps key and enabled Maps APIs required.                                                       |
| Gemini Audio                                             | Copilot microphone/transcription path implemented.                                                      | Browser microphone permission and Gemini configuration required.                                          |
| Firebase Cloud Messaging                                 | Deferred. Settings communicates the pending state; no working registration/delivery control is claimed. | FCM registration storage and event delivery are not implemented.                                          |
| Google Gmail REST API                                    | Deferred. Existing SMTP/IMAP remains the supported integration.                                         | No Gmail REST adapter is claimed.                                                                         |
| Automatic Calendar synchronization                       | Deferred. Explicit per-record calendar actions are implemented.                                         | No background synchronization worker is claimed.                                                          |
| Google Antigravity                                       | Development environment/tooling, not a runtime integration.                                             | No Antigravity-specific feature is claimed in the application.                                            |

Setup steps and environment variable names are maintained in [Google integration setup](GOOGLE_INTEGRATIONS.md) and `backend/.env.example`. Never place credentials in frontend configuration or test fixtures.

## Fresh verification record

**Run date:** 2026-12-09. **Repository checkout:** `C:\Users\sumit\Desktop\Duespilot-Prompt-War`. **HEAD:** `ba71c8570ee313f3ff64f6f05456c4eccbf34dd8`. Changes in this verification are local and uncommitted. No commit, push, deployment, or Git-history rewrite was performed by this session.

| Command                                                 | Result                                                                                                                                                    |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test`                                              | PASS — 56 tests, 0 failures.                                                                                                                              |
| `npm run test:integration`                              | PASS — 52 tests, 0 failures or skips against `duespilot_final_qa`.                                                                                        |
| `npm run test:coverage`                                 | PASS — 108 tests; 77.88% lines, 70.77% branches, 76.48% functions across `backend/**/*.js`.                                                               |
| `npm run lint:all`                                      | PASS — zero warnings.                                                                                                                                     |
| `npm run format:check`                                  | PASS — all root Markdown, `docs/**/*.md`, CI workflow YAML, and configured source files.                                                                  |
| `npm run build`                                         | PASS — 2,239 modules transformed; one 513.18 kB chunk warning.                                                                                            |
| `npm run db:qa`                                         | PASS — schema ready only in `duespilot_final_qa` via loopback MySQL.                                                                                      |
| `npm run test:browser` and `npm run test:accessibility` | PASS — browser regression and route accessibility completed. Axe reported 0 automated violations; three integration summaries were manual-review notices. |
| `npm run benchmark`                                     | PASS — helpers median 0.0313 ms / p95 0.0552 ms; health median 0.4010 ms / p95 4.0081 ms; zero errors.                                                    |
| `git diff --check`                                      | PASS after documentation updates.                                                                                                                         |
| `npm audit` and `npm audit --omit=dev`                  | PASS — each reported 0 vulnerabilities.                                                                                                                   |
| GitHub Actions                                          | Not rerun; local results do not imply a passing remote workflow.                                                                                          |
| Provider and deployment acceptance                      | NOT RUN — credentials and owner-authorized hosted verification were not available.                                                                        |

## CI and owner-side QA

The `.github/workflows/ci.yml` runs locked install, secret-history scan, offline tests, full lint and formatting, both npm audits, production build, generated frontend marker scan, isolated MySQL schema initialization, serial integration and coverage suites, Chromium browser and accessibility suites, and the benchmark. It uses a disposable CI database and read-only repository permissions. `tee` pipelines use Bash `pipefail`. This checkout's workflow changes have not been pushed or rerun on GitHub.

Run the DB-backed checks from this checkout in PowerShell with an isolated schema:

```powershell
$env:DB_HOST = '127.0.0.1'
$env:DB_NAME = 'duespilot_final_qa'
npm run db:qa
npm run test:integration
npm run test:coverage
npm run test:browser
npm run test:accessibility
```

Review the local uncommitted documentation diff before submission. No public deployment or contest submission is verified here.
