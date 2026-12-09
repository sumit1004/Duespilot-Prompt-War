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

| Parameter                   | Concrete implementation                                                                                                                                                                                                                                                                 | Source and automated evidence                                                                                                                           | Fresh measurement                                                                                                                                                                                                            | Remaining limitation                                                                                                                                                                                                                                      |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code Quality                | Application-wide ESLint, expanded Prettier gate, production build, additive schema migrations, and regression tests for production compatibility and integrations.                                                                                                                      | `package.json`; `.github/workflows/ci.yml`; `tests/locks-and-startup.test.js`; `tests/google-integrations.test.js`.                                     | `npm run lint:all`, `npm run format:check`, `npm run build`, and `git diff --check` passed on 2026-12-09.                                                                                                                    | Build warns that the largest minified JS chunk is 513.03 kB. The local branch is one commit behind its recorded `origin/main`; all current work remains uncommitted.                                                                                      |
| Security                    | Workspace-scoped Express sessions and authorization, CSRF/origin protections, strict proxy trust, signed payment verification, file signature validation, OAuth token encryption and single-use state, formula-injection neutralization, and provider-disabled test fixtures.           | `backend/auth.js`, `backend/server.js`, `backend/googleWorkspace.js`, `backend/razorpay.js`, `backend/files.js`; unit regressions in `tests/*.test.js`. | Offline suite: 56 passed, 0 failed, including trusted-proxy, signed callback, Firebase verifier, token encryption, Sheets formula-safety, and frontend-secret-marker cases. The generated bundle scan passed on 9 assets.                                                                          | Current `npm audit` and `npm audit --omit=dev` could not reach npm registry DNS. Gitleaks history scan is configured in CI but was not available locally; the updated workflow has not run on GitHub. The local frontend marker scan is a narrow check, not a substitute for Gitleaks. No independent penetration test was performed.                   |
| Efficiency                  | Deterministic fast paths avoid model calls for supported routine operations; the benchmark separates helper timing from loopback HTTP health timing.                                                                                                                                    | `backend/agent.js`, `backend/operations.js`, `tests/benchmark.js`.                                                                                      | Node.js 24.15.0 on the local Windows execution environment, 2026-12-09: 100,000 money/date helper iterations, median 0.0318 ms and p95 0.0884 ms; 100 `/health/live` requests, median 0.454 ms and p95 1.76 ms; 0 errors. | This is a small local microbenchmark without MySQL, concurrent users, external providers, or a before/after optimization comparison. It does not establish production latency.                                                                            |
| Testing                     | Offline unit tests, isolated-DB integration tests, Playwright journeys, axe checks, coverage runner, and deterministic benchmark. The new CI job provisions disposable MySQL and Chromium and uploads reports.                                                                          | `tests/`, `tests/qa.js`, `.github/workflows/ci.yml`.                                                                                                    | `npm test`: 56 passed, 0 failed. Offline backend coverage run: 23.89% lines, 63.78% branches, 29.98% functions across `backend/**/*.js`.                                                                                     | Coverage is intentionally reported as measured and is below the requested targets; DB-backed integration, coverage, browser, and protected-route checks could not complete locally because MySQL `127.0.0.1:3306` timed out. GitHub CI result is pending. |
| Accessibility               | Semantic controls, labels, responsive navigation, reduced-motion support, and Playwright/axe plus viewport and keyboard assertions are in the UI suite.                                                                                                                                 | `tests/accessibility.js`, `tests/ui-redesign.js`, `frontend/src/styles.css`.                                                                            | A fresh built-app public UI run passed landing and signup navigation; mobile menu actions were reachable; axe found zero violations and zero incomplete checks; no page errors occurred; no horizontal overflow appeared at 320, 375, 390, 414, 768, 1024, 1280, 1440 or 1920 px.                                                                                                    | The public-page run fixture-stubbed anonymous auth/profile APIs. DB-backed protected routes, dialogs, full-app responsive checks, zoom and screen-reader review remain unverified because MySQL is unavailable. No screen-reader review was performed.                                   |
| Problem Statement Alignment | DuesPilot observes invoices and buyer replies, checks workspace policy, selects deterministic or bounded AI actions, invokes authorized tools, records outcomes, and escalates uncertain work. Demo Mode uses isolated synthetic workspaces and explicitly simulated provider outcomes. | `backend/agent.js`, `backend/whatsappRecovery.js`, `backend/operations.js`, `backend/demo.js`, `docs/DEMO.md`, `tests/browser.js`.                      | Offline agent and policy tests are included in the 54 passing tests. The browser suite contains Demo entry, isolated peer, simulated workflow, reset, exit, and session-restoration assertions.                              | The current browser run failed at Demo entry because the QA MySQL server was unreachable. Therefore the end-to-end demo journey is not freshly verified in this environment.                                                                              |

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

**Run date:** 2026-12-09. **Repository checkout:** `C:\Users\sumit\Desktop\Duespilot-Prompt-War`. **Local HEAD:** `02bd07e583c0cfef1707e1128f6fc3a319802e75`. **Recorded `origin/main`:** `fd41b7a7307b38489d94c75b6f016f83ebed5606` (one commit ahead; README-only commit). No push, deployment, or Git-history rewrite was performed.

| Command                                                                                                                    | Result                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test`                                                                                                                 | PASS — 54 tests, 0 failures.                                                                                                                                           |
| Offline coverage runner                                                                                                    | PASS — 54 tests; 23.89% lines, 63.78% branches, 29.98% functions. This excludes DB integration coverage.                                                               |
| `npm run lint:all`                                                                                                         | PASS — zero warnings.                                                                                                                                                  |
| `npm run format:check`                                                                                                     | PASS — all root Markdown, `docs/**/*.md`, CI workflow YAML, and configured source files.                                                                               |
| `npm run build`                                                                                                            | PASS — 2,239 modules transformed; one 513.03 kB chunk warning.                                                                                                         |
| `git diff --check`                                                                                                         | PASS.                                                                                                                                                                  |
| `npm audit` and `npm audit --omit=dev`                                                                                     | BLOCKED — DNS resolution for `registry.npmjs.org` failed. No current vulnerability count is claimed.                                                                   |
| `npm run db:qa`, `npm run test:integration`, `npm run test:coverage`, `npm run test:browser`, full `npm run test:accessibility` | BLOCKED locally — MySQL at `127.0.0.1:3306` timed out. Browser demo entry failed at `/api/demo/enter`. Separate built-app landing/signup checks passed at nine viewport widths. No business database was modified. |
| GitHub Actions                                                                                                             | NOT RUN — workflow changes are local and have not been pushed.                                                                                                         |
| Provider and deployment acceptance                                                                                         | NOT RUN — credentials and owner-authorized hosted verification were not available.                                                                                     |

## CI and owner-side QA

The updated `.github/workflows/ci.yml` runs locked install, secret-history scan, offline tests, full lint and formatting, both npm audits, production build, generated frontend marker scan, isolated MySQL schema initialization, serial integration and coverage suites, Chromium browser and accessibility suites, and the benchmark. It uses a disposable CI database and read-only repository permissions. Its GitHub result remains pending until the owner authorizes pushing these changes.

After starting the local MySQL service, run the DB-backed checks from this checkout in PowerShell:

```powershell
$env:DB_HOST = '127.0.0.1'
$env:DB_NAME = 'duespilot_qa'
npm run db:qa
npm run test:integration
npm run test:coverage
npm run test:browser
npm run test:accessibility
```

Run `npm audit` and `npm audit --omit=dev` again from a network that can reach npm. Review the local uncommitted diff and synchronize the one-commit-behind branch deliberately before submission. No public deployment or contest submission is verified here.
