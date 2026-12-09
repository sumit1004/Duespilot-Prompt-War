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

| Criterion                   | Implementation and source                                                                                                                                                                                           | Evidence                                                                                                                                                                   | Remaining limitation                                                                                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Code quality                | `backend/jobs.js` tracks active work and drains it on stop. It shares the reminder date update between held and eligible tasks. Maintained scheduler and attendance modules use stricter lint rules and formatting. | Scheduler tests reproduce timer registration after stop and stale next-poll status. The fixed version passes both.                                                         | The large agent, payments and operations modules still contain several responsibilities.                                                                     |
| Security                    | `backend/attendanceRuntime.js` bounds health requests and rejects incomplete responses. Poll failures redact provider configuration. Existing Workspace OAuth controls stay in force.                               | Loopback health probes, unauthorized or malformed attendance requests, ledger rollback and OAuth isolation run in the test matrix. Both audits and Gitleaks pass.          | Live credentials and hosted configuration require separate operational checks.                                                                               |
| Efficiency                  | Lazy route entries and deterministic zero-Gemini paths are preserved. Shutdown waits on active work promises.                                                                                                       | The Windows chunk is 362.68 kB before and after. `tests/autopilot.integration.js` counts model calls. The scheduler and payment suites check duplicate execution.          | The 624.94 kB stable CI chunk was measured in Linux CI. This sprint has no comparable candidate CI build.                                                    |
| Testing                     | The candidate adds tests for scheduler lifecycle, service readiness, attendance probe failure, transaction rollback, upload limits and inbound mail classification.                                                 | 64 unit and 61 integration tests passed. See [Testing](TESTING.md) for repeated coverage and all quality commands.                                                         | Coverage remains below the aspirational targets. Financial provider edge cases, workforce lifecycle and startup failure paths still have uncovered branches. |
| Accessibility               | Native disclosures, keyboard focus handling and responsive layouts are preserved.                                                                                                                                   | Playwright checks drawer focus trapping and restoration, keyboard disclosures, responsive overflow and axe.                                                                | Manual screen-reader and browser zoom checks remain unverified.                                                                                              |
| Problem statement alignment | `backend/jobs.js`, `backend/agent.js` and `backend/ledger.js` persist recovery, escalation and settlement.                                                                                                          | An interrupted reply moves into owner review once. The receipt rollback fixture verifies recovery of the balance and commitment. Browser tests exercise the isolated Demo. | Demo effects are simulated. Hosted worker restart behavior and live provider delivery need separate verification.                                            |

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

The current stable release is `c8c52b704110a4c45a1b4e3398c4ab698bebf9f7`, tagged `v1.1.0-stable`. Its [quality run 48376583635](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48376583635) passed on this commit. The previous `v1.0.0-stable` tag remains at `cb1420ab9df3b0a62022db210595f07816ab5bd8`. GitHub reports a public 740 KB repository with one advertised branch, `main`.

The candidate is a local working-tree diff on `v1.1.0-stable`. [Testing](TESTING.md) records its coverage, performance and reproduction commands. Candidate CI still requires an owner-approved commit.

In the previous sprint, read-only checks of the MilesWeb landing page, liveness and database readiness returned HTTP 200 and attendance returned HTTP 503. Hosted end-to-end acceptance and organizer approval for the hosting URL remain outstanding. The local Demo journey exercises simulated provider effects. See [deployment and rollback](../DEPLOYMENT.md).
