# PromptWars evaluation evidence

## Challenge and verified revision

**Challenge 1 — Autonomous Systems: Build an AI Agent That Gets Things Done.**

DuesPilot is designed for Indian MSME owners who coordinate receivables, buyer communication and small-workforce operations without dedicated collection teams. The primary challenge story is invoice recovery; workforce and payroll tools support the same owner persona.

The application source verified by CI is commit [`7fcde3918a9784467b101486b4a2b974ae65d582`](https://github.com/sumit1004/Duespilot-Prompt-War/commit/7fcde3918a9784467b101486b4a2b974ae65d582). [Workflow #24](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327) passed its MySQL checks and MariaDB compatibility jobs. This document records evidence for that application revision; the current documentation-only edits have not themselves been committed or run through CI.

## Agent architecture and autonomous loop

```mermaid
flowchart LR
  Trigger[Overdue invoice or buyer event] --> Observe[Read workspace and invoice context]
  Observe --> Policy{Consent, eligibility and approval policy}
  Policy -->|Blocked or uncertain| Review[Owner review with reason]
  Policy -->|Eligible| Reason{Routine or ambiguous?}
  Reason -->|Routine| Deterministic[Deterministic handler]
  Reason -->|Ambiguous| Gemini[Bounded Gemini interpretation]
  Deterministic --> Validate[Validate allowlisted tool and workspace]
  Gemini --> Validate
  Validate -->|Approval required| Review
  Validate -->|Authorized| Act[Send eligible follow-up or create/reuse link]
  Review -->|Owner approves eligible action| Act
  Act --> Outcome[Observe provider reply or payment event]
  Outcome --> Verified{Provider-backed settlement verified?}
  Verified -->|Yes| Ledger[Update transactional MySQL ledger]
  Verified -->|No| State[Persist commitment, delivery state or exception]
  Ledger --> Settled{Fully settled?}
  Settled -->|Yes| Stop[Stop routine collection]
  Settled -->|No| Adapt[Recalculate next action]
  State --> Adapt
  Adapt --> Trigger
```

The model proposes structured interpretations; backend policy and authorization decide whether an action is permitted. Buyer payment claims do not change invoice balances. The Demo walkthrough uses synthetic records and simulated provider effects; it demonstrates application state transitions, not real delivery or settlement. See the [demo guide](DEMO.md) and [agent design](AGENT_DESIGN.md).

## Six evaluation criteria

### 1. Code Quality

- **Implementation:** Shared Copilot instructions, explicit policy/ledger boundaries, provider adapters, focused outstanding-invoice queries, portable database locking, and documentation integrity validation.
- **Source:** [`shared/copilot-instructions.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/shared/copilot-instructions.js), [`backend/agent.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/agent.js), [`backend/policy.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/policy.js), [`backend/ledger.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/ledger.js), [`scripts/check-docs.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/scripts/check-docs.js).
- **Regression tests:** [`copilot-instruction.test.js`](../tests/copilot-instruction.test.js), [`database-and-jobs.integration.js`](../tests/database-and-jobs.integration.js), [`documentation.test.js`](../tests/documentation.test.js).
- **Measured evidence:** Application-wide ESLint, formatting and documentation integrity passed in workflow #24. Both MySQL and MariaDB integration jobs passed.
- **Remaining limitation:** Agent, payment, route and operations modules still have multiple responsibilities. The sprint favored regression-safe targeted fixes over broad decomposition.

### 2. Security

- **Implementation:** Workspace-scoped authorization, session regeneration, CSRF and origin checks, schema validation, parameterized SQL, encrypted Workspace refresh tokens, OAuth state replay protection, provider-signed payment verification, idempotency, upload validation and separate synthetic Demo sessions.
- **Source:** [`SECURITY.md`](../SECURITY.md), [`backend/auth.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/auth.js), [`backend/googleWorkspace.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/googleWorkspace.js), [`backend/razorpay.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/razorpay.js), [`tests/qa.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/tests/qa.js).
- **Regression tests:** [`agent-security.integration.js`](../tests/agent-security.integration.js), [`razorpay.integration.js`](../tests/razorpay.integration.js), [`google-workspace.integration.js`](../tests/google-workspace.integration.js), [`qa-guard.test.js`](../tests/qa-guard.test.js).
- **Measured evidence:** Both dependency audits reported zero vulnerabilities; the frontend secret-marker scan passed; Gitleaks reported no leaks in workflow #24. The latest Gitleaks log reports **one commit scanned**, so workflow #24 is not claimed as a full-history scan. `SECURITY.md` records an earlier local full-history scan of 14 reachable commits; its exact revision is not pinned there.
- **Remaining limitation:** Automated security checks are not a penetration test. Live provider security and hosting configuration require separate owner-controlled review.

### 3. Efficiency

- **Implementation:** Deterministic paths for supported routine requests, bounded Gemini work, controlled retries, duplicate-action protection, eligible payment-link reuse, lazy-loaded routes, focused invoice queries and scheduler shutdown handling.
- **Source:** [`backend/agent.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/agent.js), [`backend/jobs.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/jobs.js), [`frontend/src/Entry.jsx`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/frontend/src/Entry.jsx), [`tests/benchmark.js`](../tests/benchmark.js).
- **Regression tests:** [`autopilot.integration.js`](../tests/autopilot.integration.js), [`database-and-jobs.integration.js`](../tests/database-and-jobs.integration.js), [`copilot-instruction.test.js`](../tests/copilot-instruction.test.js).
- **Measured evidence:** Comparable Linux CI builds recorded a largest JavaScript chunk change from 862.42 kB to 624.94 kB; latest gzip size 178.48 kB, about 27.5% lower. Workflow #24 microbenchmarks had zero errors: 100,000 money/date iterations, median 0.05332 ms and p95 0.11756 ms; 100 Express health requests, median 0.542665 ms and p95 1.680511 ms.
- **Remaining limitation:** These are CI build and microbenchmark measurements, not hosted production-load measurements. No query-count reduction is claimed.

### 4. Testing

- **Implementation:** Unit, isolated database integration, MySQL/MariaDB compatibility, browser, accessibility, security regression, coverage, secret scanning, dependency audits, build and benchmark checks run in CI.
- **Source and test references:** [`tests/`](../tests/), [`ci.yml`](../.github/workflows/ci.yml), [MySQL checks job](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327/job/148682338582), [MariaDB job](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327/job/148682337906).
- **Measured evidence:** 67/67 unit tests; 61/61 MySQL integration tests; 128/128 combined, zero failed or skipped; 61/61 MariaDB 11.4 integration tests run separately. Backend coverage: 81.62% line, 72.20% branch and 80.73% function. Browser and accessibility regression passed.
- **Improvements over prior evidence:** The current CI source is tied to workflow #24 and commit `7fcde39`; the former 125-test published result and later “uncommitted candidate” wording are superseded. Earlier 108, 115 and 125 counts remain historical only.
- **Remaining limitation:** Backend coverage is below aspirational 90–95% goals. Coverage figures do not represent frontend coverage.

### 5. Accessibility

- **Implementation:** Responsive navigation and layouts, semantic forms and controls, keyboard support, focus handling and reduced-motion support.
- **Source and tests:** [`frontend/src`](https://github.com/sumit1004/Duespilot-Prompt-War/tree/7fcde3918a9784467b101486b4a2b974ae65d582/frontend/src), [`browser.js`](../tests/browser.js), [`ui-redesign.js`](../tests/ui-redesign.js), [`accessibility.js`](../tests/accessibility.js).
- **Measured evidence:** Workflow #24 accessibility and responsive regression passed across 27 states with zero automated axe violations and zero axe review notices.
- **Remaining limitation:** Manual screen-reader testing and manual 200% browser-zoom review were not performed. Automated axe checks alone do not prove full WCAG 2.2 AA conformance.

### 6. Problem Statement Alignment

- **Implementation:** The recovery workflow observes overdue invoices and buyer events, applies business policy, chooses deterministic or bounded Gemini interpretation, validates workspace-authorized tools, records outcomes, verifies provider-backed settlements and adapts, stops or escalates.
- **Source:** [`backend/agent.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/agent.js), [`backend/jobs.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/jobs.js), [`backend/ledger.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/ledger.js), [`backend/demoWorkflow.js`](https://github.com/sumit1004/Duespilot-Prompt-War/blob/7fcde3918a9784467b101486b4a2b974ae65d582/backend/demoWorkflow.js), [`docs/DEMO.md`](DEMO.md).
- **Regression tests:** [`autopilot.integration.js`](../tests/autopilot.integration.js), [`integration.js`](../tests/integration.js), [`browser.js`](../tests/browser.js).
- **Measured evidence:** The isolated demo browser journey and database tests verify synthetic recovery state changes, Copilot queries, reset, exit and session/workspace isolation. No real provider call is made by the demo.
- **Remaining limitation:** Demo provider effects are simulated. The owner reports that the deployed MilesWeb Copilot works after the MariaDB correction, but workflow #24 is CI evidence and does not independently verify the hosted Copilot journey. Organizer eligibility for MilesWeb remains to be confirmed; no Cloud Run hosting is claimed.

## Production compatibility case study

The main QA job uses MySQL 8.4 and a separate job checks MariaDB 11.4. The hosted Copilot encountered a MariaDB error because a workforce settings lock used MySQL-specific `FOR UPDATE OF s` syntax. The implementation now locks the intended settings row with a portable strategy and uses compatible reminder JSON querying. SQL error classification and shared Copilot instruction definitions were corrected, and all six visible Copilot examples have integration assertions. Workflow #24 passed all 61 integration cases on each database engine. This verifies the exercised compatibility paths, not every MySQL/MariaDB difference. The owner reports the correction was deployed and the previously failing hosted Copilot works.

## Google and Firebase service status

| Service                                           | Source status                                                                                          | Live-verification boundary                                                                                            |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Gemini reasoning, image extraction and audio      | Implemented; offline/fixture tests are used in CI.                                                     | Live calls require owner configuration and are not made by automated tests.                                           |
| Gmail SMTP/IMAP                                   | Existing integration retained.                                                                         | Live delivery and synchronization require authorized mail configuration; this is not Gmail REST.                      |
| Firebase Authentication                           | Web sign-in and server-side ID-token verification implemented; fixture-tested.                         | Firebase project, authorized domain and Admin SDK configuration required.                                             |
| Workspace OAuth, Sheets, Drive, Docs and Calendar | Shared authorization and user-facing actions implemented; provider fixtures cover selected boundaries. | Google consent, enabled APIs, scopes, callbacks and token-encryption configuration required for live provider access. |
| Google Maps                                       | Optional attendance map and configuration status.                                                      | Restricted Maps key required; GPS is location evidence, not proof of physical presence.                               |
| Firebase Cloud Messaging                          | Deferred.                                                                                              | No browser push registration or delivery is claimed.                                                                  |
| Gmail REST API                                    | Deferred; SMTP/IMAP is preserved.                                                                      | No REST adapter is claimed.                                                                                           |
| Automatic Calendar synchronization                | Deferred; explicit record-based calendar actions are available.                                        | No background sync worker is claimed.                                                                                 |
| Google Antigravity                                | Development tooling.                                                                                   | Not a runtime integration.                                                                                            |

## Deployment and repository boundary

The public application URL is [duespilot.herositepro.com](https://duespilot.herositepro.com/), hosted on MilesWeb. The owner reports manually deploying the verified runtime and built frontend after the MariaDB fix. The hosted Copilot outcome is owner-reported, not an independent CI assertion. Confirm organizer hosting eligibility before submission.

At the verified application revision before this documentation-only update, GitHub metadata recorded public visibility, one branch (`main`) and a repository size of 963 KB. The tracked tree contained 134 files and approximately 2.17 MB of content. Recheck GitHub-reported repository size after publishing the documentation update; local Git object storage is a different measurement. The competition limit is below 10 MB.

No official category weights or self-assigned competition scores are provided here. See [testing commands and coverage details](TESTING.md) for reproduction instructions.
