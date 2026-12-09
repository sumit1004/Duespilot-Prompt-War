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

| Criterion                   | Implementation and source                                                                                                                                                                                                                                    | Evidence                                                                                                                                                                                    | Remaining limitation                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Code quality                | Shared Copilot examples and intent classification live in `shared/copilot-instructions.js`; `backend/operations.js` and `frontend/src/Operations.jsx` consume the same definition. `scripts/check-docs.js` catches merge scars and repeated README sections. | Application-wide ESLint, formatting and documentation integrity checks passed. Both MySQL and MariaDB integration suites passed against current source.                                     | Large agent, payment and operations modules still contain multiple responsibilities; no broad refactor was attempted.                |
| Security                    | Existing workspace authorization, QA provider isolation, OAuth, CSRF, session and payment safeguards were preserved. The MariaDB CI job uses disposable loopback credentials and no live providers.                                                          | Payment, tenant-isolation and provider-fixture suites passed. Both dependency audits reported zero vulnerabilities; frontend private-marker scan passed across 16 assets.                   | Gitleaks was not available for scanning the uncommitted candidate. The earlier full-history scan only covers the published baseline. |
| Efficiency                  | Shared deterministic Copilot classifications keep supported examples out of Gemini reasoning. The live invoice command uses a focused, workspace-scoped query instead of computing unrelated financial summaries.                                            | The local build's largest chunk is 362.68 kB (111.26 kB gzip). Deterministic-path and duplicate-execution assertions pass. Current local benchmark had zero errors.                         | Benchmark is a small local microbenchmark; no hosted latency or controlled before/after performance improvement is claimed.          |
| Testing                     | Regression coverage includes all six visible Copilot samples in isolated Demo Mode, plus the existing payment, recovery, workforce and security scenarios. CI adds a MariaDB 11.4 integration job.                                                           | 67 unit tests and 61 integration tests passed on MySQL; the 61 integration tests also passed on MariaDB. Combined coverage: 128 passed, 81.70% lines, 71.89% branches and 80.73% functions. | Coverage remains below aspirational 90–95% targets. The uncommitted candidate has no GitHub workflow result.                         |
| Accessibility               | Existing responsive navigation, labels, focus handling, dialogs and reduced-motion behavior are preserved.                                                                                                                                                   | Fresh Playwright accessibility run checked 27 states: zero axe violations and zero review notices. Browser regression passed.                                                               | Manual screen-reader testing and manual 200% browser-zoom review were not performed.                                                 |
| Problem statement alignment | `backend/agent.js`, `backend/jobs.js`, `backend/ledger.js` and `backend/demoWorkflow.js` support observe → policy → act → verify → adapt/escalate. The demo Copilot exposes all six sample prompts.                                                          | MySQL and MariaDB integration runs verify the demo workflow and all six Copilot examples against persisted synthetic workspace data; no external provider was contacted.                    | Demo provider effects are simulated. Live delivery and hosted worker restart behavior need separate verification.                    |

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

## Published release and local candidate

The latest published source baseline is `e096bdb44721da97d1cf2cfba15f35b16c408457`; its [quality run 48391265157](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48391265157) passed. The protected `v1.1.0-stable` tag remains at `c8c52b704110a4c45a1b4e3398c4ab698bebf9f7`, and `v1.0.0-stable` remains at `cb1420ab9df3b0a62022db210595f07816ab5bd8`.

This local uncommitted candidate is based on `e096bdb`. Its fresh test counts, coverage, browser and accessibility results are recorded in [Testing](TESTING.md). Candidate CI requires an owner-approved commit; no push or deployment has been made.

In the previous sprint, read-only checks of the MilesWeb landing page, liveness and database readiness returned HTTP 200 and attendance returned HTTP 503. Hosted end-to-end acceptance and organizer approval for the hosting URL remain outstanding. The local Demo journey exercises simulated provider effects. See [deployment and rollback](../DEPLOYMENT.md).
