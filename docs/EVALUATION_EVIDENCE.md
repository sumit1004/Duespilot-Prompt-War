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

| Criterion                   | Implementation and source                                                                                                                                    | Regression evidence                                                                                                                                                                                          | Remaining limitation                                                                                                                                                     |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Code quality                | `eslint.config.js` restores full rules for maintained Google backend and test modules. Prettier checks `frontend/src/main.jsx` and the maintained harnesses. | Full lint and formatting commands pass.                                                                                                                                                                      | Large agent, ingestion, payments and UI modules still have mixed responsibilities.                                                                                       |
| Security                    | `backend/googleWorkspace.js` keeps OAuth secrets server-side and verifies scope and account continuity. `tests/qa.js` pins the validated loopback host.      | `tests/google-workspace.integration.js` and `tests/qa-guard.test.js` cover OAuth replay, workspace isolation, revoked credentials and private client configuration. Both audits report zero vulnerabilities. | Rotate any Google OAuth secret previously used with an affected build. Production provider authorization remains a separate check.                                       |
| Efficiency                  | `frontend/src/main.jsx` loads feature routes on demand. Deterministic paths in `backend/agent.js` avoid Gemini for recognized requests.                      | The local largest chunk fell from 513.18 to 362.68 kB. `tests/autopilot.integration.js` counts model calls, and the payment and scheduler suites check duplicate prevention.                                 | Benchmark is local. The reported 862.42 kB CI chunk difference has no verified root cause.                                                                               |
| Testing                     | Guarded MySQL, deterministic provider fixtures, Playwright, axe and coverage floors.                                                                         | Seven added tests cover OAuth, Firebase linking, scheduler decisions, idempotent schema initialization and QA boundaries. See [Testing](TESTING.md).                                                         | Coverage remains below 95% lines/functions and 90% branches. Fresh schema failures and additional attendance, worker and provider lifecycle branches need more coverage. |
| Accessibility               | Native disclosures use visible provider names in `frontend/src/Settings.jsx`.                                                                                | `tests/ui-redesign.js` verifies integration controls open and close by keyboard and checks responsive overflow. Axe found zero violations and zero manual-review notices in the audited states.              | A screen-reader review and manual zoom audit were not performed.                                                                                                         |
| Problem statement alignment | `backend/jobs.js`, `backend/agent.js` and `backend/ledger.js` persist recovery, owner review and settlement state.                                           | `tests/database-and-jobs.integration.js` verifies scheduled eligibility and missed commitments. `tests/browser.js` exercises isolated Demo entry, recovery, reset and exit.                                  | Demo uses synthetic payment and communication effects. Live provider delivery and restart behavior on the hosted worker need separate verification.                      |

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

## Stable release and local candidate

The verified stable release is `cb1420ab9df3b0a62022db210595f07816ab5bd8`, tagged `v1.0.0-stable`. GitHub Actions runs [48361717545](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48361717545) and [48363186466](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48363186466) succeeded for that commit. GitHub reports the repository is public and 706 KB. The remote advertises one branch, `main`. The stable source tree has 2,131,298 bytes of tracked content before compression.

The local candidate is a working-tree diff on that commit. [Testing](TESTING.md) records its checks and exact reproduction commands. A new commit and its CI run require owner approval.

The MilesWeb landing page, liveness and database readiness returned HTTP 200 during read-only checks. Attendance readiness returned HTTP 503. The submission form's Cloud Run requirement and any MilesWeb exception need organizer confirmation. The local QA results cover the Demo journey, and hosted end-to-end acceptance requires separate authorization. See [deployment and rollback](../DEPLOYMENT.md).
