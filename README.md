# DuesPilot AI

### Less chasing. More doing.

**An autonomous business operations agent for Indian MSMEs.**

DuesPilot AI transforms overdue invoices into controlled, context-aware recovery workflows. It identifies pending payments, interprets buyer responses, executes authorized actions, verifies financial outcomes and adapts its next decision.

Workforce coordination, payroll visibility and cash-flow intelligence support the same business owner.

**PromptWars × Rungta University**

**Selected Challenge: Autonomous Systems — Build an AI Agent That Gets Things Done**

**Author: Sumit Kumar**

[Live Application](https://duespilot.herositepro.com/) · [Explore the demo](docs/DEMO.md) · [Latest quality workflow](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327) · [Architecture](docs/ARCHITECTURE.md) · [Testing evidence](docs/TESTING.md) · [Security](SECURITY.md)

[![Quality Workflow](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml)

---

## Engineering at a Glance

The application source at `7fcde3918a9784467b101486b4a2b974ae65d582` passed [GitHub Actions workflow #24](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327). Both the MySQL checks job and MariaDB compatibility job completed successfully.

| Engineering metric                                       |                                                Latest verified result |
| -------------------------------------------------------- | --------------------------------------------------------------------: |
| Offline unit tests                                       |                                                          67/67 passed |
| MySQL integration tests                                  |                                                          61/61 passed |
| Combined MySQL test suite                                |                                   128/128 passed; 0 failed, 0 skipped |
| MariaDB 11.4 integration tests                           |       61/61 passed (same integration cases, separate database engine) |
| Backend coverage                                         |                     81.62% lines · 72.20% branches · 80.73% functions |
| Browser regression                                       |                                                                Passed |
| Accessibility regression                                 |                   27 states · 0 axe violations · 0 axe review notices |
| Full and production dependency audits                    |                                    0 vulnerabilities reported in each |
| Application lint, formatting and documentation integrity |                                                                Passed |
| Production build and frontend secret-marker scan         |                                                                Passed |
| Latest-run Gitleaks result                               |                                 No leaks detected; one commit scanned |
| Deterministic CI benchmark                               |                                                              0 errors |
| Linux CI largest JavaScript chunk                        | 624.94 kB (178.48 kB gzip), 27.5% below earlier 862.42 kB measurement |

The exact job records are available for [MySQL checks](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327/job/148682338582) and [MariaDB compatibility](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327/job/148682337906). The MariaDB run repeats the 61 integration tests and is not added to the 128-test combined count.

These are CI measurements for the cited commit. They do not imply live Google-provider acceptance, production-load performance or complete WCAG conformance. The latest Gitleaks job reports one commit scanned; it is not described here as a full-history scan.

Historical combined test counts were 108, 115 and 125 in earlier releases. The latest verified count is 128; earlier results are not added to it.

See [Testing Evidence](docs/TESTING.md) for reproduction commands and detailed measurements.

---

## 1. The Problem

For example, a small agency might complete a hypothetical ₹65,000 client project and then spend weeks following up while salaries, operating expenses and new deadlines keep approaching. This is an illustrative scenario, not a customer result.

For small-business owners, delayed payments are more than an accounting problem. They affect working capital, workforce commitments and business growth.

India's Economic Survey 2025–26 estimates that approximately **₹8.1 lakh crore** is locked in delayed MSME payments.

Source: [Government of India — Press Information Bureau](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3)

Traditional spreadsheets and dashboards identify pending work. However, owners must still decide what to do, contact buyers, interpret responses, verify payments and manage exceptions.

**DuesPilot addresses the gap between knowing what needs to be done and actually getting it done.**

### Target Persona

Indian MSME owners, freelancers, service agencies, suppliers and contractors who manage receivables and small workforces without dedicated collections or operations teams.

### Objective

Reduce repetitive administrative effort while maintaining financial accuracy, customer relationships, transparency and owner control.

---

## 2. The Solution

Most business software tells users what needs to be done.

DuesPilot is designed to take authorized action.

Its core autonomous lifecycle is:

**Observe → Reason → Act → Verify → Adapt**

The application combines contextual AI reasoning, deterministic business rules, persistent scheduling, authorized external tools and transactional financial records.

Unlike a conventional chatbot, DuesPilot maintains business state, performs eligible actions, observes their outcomes and decides what should happen next.

Human oversight remains available throughout the lifecycle.

---

## 3. Experience DuesPilot in Two Minutes

1. Open the [live application](https://duespilot.herositepro.com/).
2. Select **Explore Demo**.
3. Enter the isolated fictional business workspace.
4. Review the outstanding invoices.
5. Select **Run Demo Workflow**.
6. Observe the agent evaluate an overdue invoice, process a synthetic buyer response and reconcile a simulated partial payment.
7. Inspect the updated outstanding balance, recovery timeline and next-action decision.
8. Open **AI Copilot** to explore supported business queries.
9. Explore Workforce, Cash Flow and Reports.
10. Select **Reset Demo** or **Exit Demo** when finished.

### Safe Demo Environment

The demo uses isolated synthetic records and simulated provider effects.

It does not send real emails, contact real WhatsApp accounts, transfer money or access an owner's private business workspace.

The demo demonstrates actual application logic and financial state transitions without requiring private provider credentials.

[Complete Demo Guide](docs/DEMO.md)

---

## 4. Autonomous Agent Lifecycle

```mermaid
flowchart TD
    O[Observe invoice and buyer context] --> P{Policy and eligibility}
    P -->|Blocked or uncertain| H[Owner review]
    P -->|Eligible| D{Supported routine intent?}
    D -->|Yes| R[Deterministic reasoning]
    D -->|Ambiguous| G[Bounded Gemini interpretation]
    R --> V[Validate tool and authorization]
    G --> V
    V --> A{Execution permitted?}
    A -->|Approval required| H
    A -->|Authorized| E[Execute eligible action]
    H -->|Approved eligible action| E
    E --> F[Observe buyer or provider response]
    F --> X{Verified financial outcome?}
    X -->|Yes| L[Update transactional ledger]
    X -->|No| C[Record commitment or exception]
    L --> S{Fully settled?}
    S -->|Yes| T[Stop routine collections]
    S -->|No| N[Recalculate next action]
    C --> N
    N --> O
```

### Context-Aware Decisions

| Observed context                | Agent behavior                                            |
| ------------------------------- | --------------------------------------------------------- |
| Eligible overdue invoice        | Prepare or send an authorized reminder                    |
| Buyer requests balance          | Respond using current invoice records                     |
| Buyer requests invoice document | Prepare an authorized resend                              |
| Buyer requests payment link     | Create or reuse an eligible payment link                  |
| Buyer promises payment          | Record commitment and schedule follow-up                  |
| Buyer claims payment            | Seek verification without changing the ledger prematurely |
| Buyer disputes invoice          | Hold inappropriate collection actions and request review  |
| Verified partial payment        | Update the remaining balance                              |
| Verified full settlement        | Stop routine collection actions                           |
| Missed commitment               | Create an owner review item                               |
| Provider failure                | Apply controlled retry or review policy                   |
| Uncertain authorization         | Prevent execution and escalate                            |

### Hybrid Intelligence

Routine supported instructions use deterministic execution paths, avoiding unnecessary Gemini API calls.

Ambiguous instructions use bounded Gemini reasoning with structured interpretation.

Every proposed action must pass backend validation, workspace authorization and business policy before execution.

The model cannot independently authorize arbitrary commands or financial changes.

[Agent Design](docs/AGENT_DESIGN.md)

---

## 5. Product Capabilities

### Autonomous Receivables

- Manual and bulk invoice creation.
- PDF, spreadsheet and supported image ingestion.
- Invoice extraction, correction and duplicate detection.
- Overdue invoice identification.
- Scheduled recovery and follow-up management.
- Manual and automatic approval policies.
- Buyer response interpretation.
- Payment commitments, disputes and escalation evidence.

### Verified Payment Reconciliation

- Razorpay payment-link integration.
- Authorized payment-link generation and reuse.
- Signed payment-event verification.
- Partial and full payment reconciliation.
- Transactional financial ledger.
- Duplicate and replay protection.
- Financial rollback and controlled retry.
- Collection stop conditions following verified settlement.

### Workforce Operations

- Worker directory and spreadsheet imports.
- Individual and bulk task assignments.
- Deadlines and progress updates.
- Worker notifications.
- WhatsApp-linked communication.
- Owner review and exception management.

### Smart Attendance and Payroll

- Location-assisted attendance.
- Configurable geofence checks.
- Registered-sender verification.
- Short-lived attendance links.
- Attendance exports and owner-reviewed exceptions.
- Monthly payroll records and payment references.

Attendance provides location evidence rather than guaranteed physical-presence verification. Payroll records payments but does not initiate bank transfers.

### Business Intelligence

- Unified owner dashboard.
- Receivables and payroll visibility.
- Cash-flow projections.
- Expected payment commitments.
- Scheduled business reports.
- Activity history and operational insights.

### AI Copilot

The conversational Copilot supports workspace-scoped business instructions, including:

- Pending invoices.
- Attendance summaries.
- Payroll information.
- Open tasks.
- Business summaries and reports.
- Supported workforce actions.

Routine supported commands use deterministic logic. Live AI interpretation and voice processing require authorized configuration.

---

## 6. Google Ecosystem

| Google technology                                        | Role and verification boundary                                                                                                                                                                                        |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Google Antigravity                                       | AI-assisted development environment; not a runtime application integration.                                                                                                                                           |
| Gemini API and multimodal/audio capabilities             | Context-aware interpretation, supported document extraction and configured Copilot transcription. Live calls require owner configuration; automated tests use offline fixtures.                                       |
| Gmail SMTP/IMAP                                          | Existing business communication integration; live delivery and inbox synchronization require authorized mail configuration. This is not the Gmail REST API.                                                           |
| Firebase Authentication                                  | Google sign-in with server-side ID-token verification; fixture tests pass. Firebase project and Admin SDK configuration are required for live sign-in.                                                                |
| Google Workspace OAuth, Sheets, Drive, Docs and Calendar | Shared OAuth infrastructure and visible application actions are fixture-tested. Owner OAuth consent, enabled APIs, scopes and token-encryption configuration are required before claiming live provider connectivity. |
| Google Maps                                              | Optional attendance map; a referrer-restricted Maps key is required. Coordinate entry and server-side geofence checks remain available as fallback.                                                                   |
| Firebase Cloud Messaging                                 | Deferred; no browser push registration or delivery is claimed.                                                                                                                                                        |
| Gmail REST API and automatic Calendar synchronization    | Deferred; SMTP/IMAP and explicit record-based calendar actions remain separate features.                                                                                                                              |

Google sign-in and Workspace authorization are separate operations. Workspace integrations require explicit consent, least-privilege scopes and authorized credentials; OAuth client secrets remain server-side. Provider fixtures do not establish live external connectivity.

External integrations depend on provider configuration, availability and quotas.

[Google Integration Guide](docs/GOOGLE_INTEGRATIONS.md)

---

## 7. Technical Architecture

```mermaid
flowchart LR
    Owner[Business Owner] --> UI[React Frontend]
    Buyer[Buyer Communication] --> API[Express API]
    Worker[Worker] --> API
    UI --> API
    API --> Auth[Workspace Authorization]
    Auth --> Agent[Autonomous Agent and Copilot]
    Jobs[Scheduler] --> Agent
    Agent --> Gemini[Google Gemini]
    Agent --> Policy[Policy and Validation]
    Policy --> Providers[Gmail / WhatsApp / Razorpay]
    Providers --> Ledger[Verified Financial Ledger]
    Ledger --> DB[(MySQL / MariaDB)]
    Agent --> DB
    Auth --> DB
```

### Technology Stack

| Layer                  | Technology                                   |
| ---------------------- | -------------------------------------------- |
| Frontend               | React, Vite, JavaScript, CSS                 |
| Backend                | Node.js, Express                             |
| Database               | MySQL, mysql2                                |
| AI                     | Google Gemini SDK                            |
| Scheduling             | node-cron                                    |
| Authentication         | bcrypt, express-session, Firebase            |
| Communication          | Gmail SMTP/IMAP, WhatsApp Web                |
| Payments               | Razorpay                                     |
| Documents              | PDFKit, PDF parsing, SheetJS                 |
| Validation             | Zod                                          |
| Security               | Helmet, CSRF checks, rate limiting           |
| Testing                | Node test runner, Supertest, Playwright, axe |
| Continuous integration | GitHub Actions                               |

The project separates application interfaces, business policies, provider integrations, database operations and engineering verification.

[Architecture](docs/ARCHITECTURE.md) · [Database](docs/DATABASE.md) · [API Reference](docs/API_REFERENCE.md)

---

## 8. Security and Responsible Autonomy

DuesPilot treats incoming messages, uploaded documents, model responses and external provider data as untrusted inputs.

### Implemented Controls

- Workspace-scoped authorization.
- Password hashing and session regeneration.
- CSRF and origin protection.
- Secure production cookie configuration.
- Parameterized database queries.
- Structured input and tool validation.
- Consent and approval enforcement.
- Signed payment verification.
- Transactional financial updates.
- Replay and duplicate-action protection.
- Server-side OAuth client-secret handling.
- Encrypted OAuth tokens.
- Upload validation and size restrictions.
- Provider credential redaction.
- Isolated synthetic demo sessions.

A buyer's payment claim or AI-generated statement cannot independently change a verified financial balance.

Production credentials, private environment files, database backups and linked-device sessions must remain outside Git.

See [Security Policy](SECURITY.md).

---

## 9. Efficiency and Reliability

DuesPilot minimizes unnecessary external API usage through deterministic reasoning and controlled execution.

### Engineering Optimizations

- Zero Gemini calls for tested routine deterministic paths.
- Bounded model usage and retry behavior.
- Persistent scheduling and duplicate-action prevention.
- Reuse of eligible payment links.
- Lazy loading of frontend routes.
- Graceful scheduler shutdown.
- Bounded attendance health probes.
- Transaction-safe financial operations.

### Verified Frontend Optimization

| Comparable Linux CI build    | Earlier largest JavaScript chunk | Latest largest JavaScript chunk | Latest gzip size |
| ---------------------------- | -------------------------------: | ------------------------------: | ---------------: |
| Workflow #16 to workflow #24 |                        862.42 kB |                       624.94 kB |        178.48 kB |

The largest Linux CI JavaScript chunk decreased by approximately **27.5%** across these recorded builds. Local Windows bundle measurements are intentionally not mixed into this comparison.

The remaining bundle warning is documented rather than suppressed.

Workflow #24's controlled CI microbenchmarks reported zero errors:

| Operation               | Iterations |      Median |         P95 | Errors |
| ----------------------- | ---------: | ----------: | ----------: | -----: |
| Money and date helpers  |    100,000 |  0.05332 ms |  0.11756 ms |      0 |
| Express health endpoint |        100 | 0.542665 ms | 1.680511 ms |      0 |

These are controlled CI microbenchmarks, not production load tests or external-provider throughput measurements. No SQL query-count reduction is claimed.

[Performance and Testing Evidence](docs/TESTING.md)

---

## 10. Testing and Quality Assurance

The engineering verification strategy includes:

- Unit tests.
- Isolated database-backed integration tests.
- Backend coverage enforcement.
- Browser end-to-end regression.
- Accessibility and responsive checks.
- Application-wide lint.
- Formatting checks.
- Dependency audits.
- Secret scanning.
- Production build verification.
- Deterministic benchmarks.

Critical regression scenarios cover:

- Workspace isolation and authorization.
- Untrusted buyer and model instructions.
- Automatic and manual approval boundaries.
- Payment verification and financial rollback.
- Duplicate and forged provider events.
- OAuth scope, identity and replay protection.
- Scheduled recovery and shutdown.
- Invoice upload validation.
- Attendance readiness and exception handling.
- Demo isolation, reset and exit.

Workflow #24 verified both database engines: 61/61 MySQL integration tests and 61/61 MariaDB 11.4 integration tests. The workflow's combined 128-test count includes 67 unit tests and the 61 MySQL integration tests; MariaDB repeats those integration cases against a second engine.

Automated tests use controlled provider fixtures and isolated QA records. Live provider acceptance is a separate verification activity.

[Detailed Testing Results](docs/TESTING.md)

### Production reliability: MySQL and MariaDB compatibility

The hosted application uses MariaDB 11.4 while the main QA job uses MySQL 8.4. MariaDB rejected a MySQL-specific `FOR UPDATE OF s` clause in a workforce settings lock. The fix locks the intended row with a portable strategy and keeps the reminder JSON query compatible. SQL error classification and shared Copilot instruction handling were also corrected, and integration assertions cover all six visible Demo Copilot examples.

Workflow #24 passed the same 61 integration cases against MySQL and MariaDB separately: [MySQL checks](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327/job/148682338582) · [MariaDB compatibility](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327/job/148682337906). This verifies the tested compatibility paths, not every possible engine difference. The owner reports that the deployed Copilot now works; hosted end-to-end verification is separate from CI.

---

## 11. Accessibility

The application supports responsive interfaces, keyboard navigation, accessible controls, semantic forms and focus management.

The latest verified workflow passed accessibility verification across **27 audited states**, reporting:

- **Zero automated axe violations.**
- **Zero axe manual-review notices.**

Automated checks do not establish complete WCAG conformance. Manual screen-reader and 200% browser-zoom checks were not performed in this verification cycle.

---

## 12. Evaluation Traceability

| Evaluation criterion        | Implementation and current evidence                                                                                                                                                                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code Quality                | Application-wide lint, formatting and documentation integrity passed; shared Copilot instruction contracts and portable MySQL/MariaDB behavior. Remaining large modules are listed in [evaluation evidence](docs/EVALUATION_EVIDENCE.md). |
| Security                    | Workspace authorization, session/CSRF safeguards, payment verification, OAuth boundaries, provider isolation, passing dependency audits and no leaks detected in the latest one-commit Gitleaks scan.                                     |
| Efficiency                  | Tested deterministic paths, lazy-loaded routes, bounded provider work, 27.5% lower largest Linux CI chunk and error-free CI microbenchmarks.                                                                                              |
| Testing                     | 128/128 combined tests, 81.62% backend line, 72.20% branch and 80.73% function coverage; browser and database-engine regressions passed.                                                                                                  |
| Accessibility               | 27 automated states with zero axe violations and review notices; manual screen-reader and 200% zoom reviews remain outstanding.                                                                                                           |
| Problem Statement Alignment | Persistent observe → policy → act → verify → adapt/escalate recovery loop demonstrated using isolated synthetic Demo Mode data.                                                                                                           |

See [Detailed Evaluation Evidence](docs/EVALUATION_EVIDENCE.md).

---

## 13. Run Locally

### Requirements

- Node.js 24.12.0 or newer.
- CI-tested Node.js version: 24.15.0.
- npm and Git.
- An isolated MySQL database or a compatible MariaDB environment.

### Installation

```powershell
git clone https://github.com/sumit1004/Duespilot-Prompt-War.git
cd Duespilot-Prompt-War
npm.cmd ci
```

### Environment Configuration

```powershell
if (-not (Test-Path backend/.env)) {
    Copy-Item backend/.env.example backend/.env
}
```

Configure the private database and session settings using `backend/.env.example`.

Do not commit credentials or business records.

Use an explicitly isolated database for development and automated testing.

### Start the Application

```powershell
npm.cmd run db:init
npm.cmd run dev:local
```

Open the local URL provided by the development server and select **Explore Demo** for provider-free evaluation.

### Production Build

```powershell
npm.cmd run build
npm.cmd start
```

Production requires authorized environment configuration, HTTPS, private database connectivity and a reliable process supervisor.

[Reproduce Quality Checks](docs/TESTING.md) · [Deployment Guide](DEPLOYMENT.md)

---

## 14. Assumptions and Limitations

- Business owners provide accurate invoice and buyer information.
- External communication requires authorized accounts and appropriate consent.
- Live integrations depend on provider configuration and availability.
- Demo Mode simulates external provider effects.
- Payment claims require independent verification.
- Browser GPS provides location evidence rather than guaranteed physical presence.
- Payroll tracks external payment records rather than initiating transfers.
- Cash-flow predictions depend on recorded information and assumptions.
- Automated tests do not guarantee the absence of defects.
- The current hosted application uses MilesWeb. Organizer acceptance of the hosting destination must be confirmed against the submission requirements.
- The owner reports that the MariaDB compatibility correction was deployed and the previously failing hosted Copilot now works. This is owner-reported operational evidence; workflow #24 independently verifies CI, not the hosted Copilot journey.
- The current public application is hosted on MilesWeb, not Cloud Run. Confirm organizer hosting eligibility before submission; no Cloud Run deployment is claimed.

No recovered revenue, customer adoption or measured commercial impact is claimed without supporting evidence.

### Competition repository checks

At the verified application revision before this documentation-only update, GitHub metadata recorded a public repository with one branch (`main`) and a reported size of 963 KB. The tracked tree contained 134 files and approximately 2.17 MB of file content. These figures describe that revision and measurement method; recheck GitHub's size after publishing documentation changes. The stated competition limit is below 10 MB.

---

## 15. Engineering Documentation

- [Product Requirements](docs/PRD.md)
- [System Requirements](docs/REQUIREMENTS.md)
- [Technical Architecture](docs/ARCHITECTURE.md)
- [Autonomous Agent Design](docs/AGENT_DESIGN.md)
- [Database Design](docs/DATABASE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Google Integrations](docs/GOOGLE_INTEGRATIONS.md)
- [Testing and Verification](docs/TESTING.md)
- [Evaluation Evidence](docs/EVALUATION_EVIDENCE.md)
- [Demo Guide](docs/DEMO.md)
- [Security Policy](SECURITY.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Submission Checklist](docs/SUBMISSION_CHECKLIST.md)

---

## Author

**Sumit Kumar**

Built for **PromptWars × Rungta University** under the challenge **Build an AI Agent That Gets Things Done**.

With gratitude to Hack2skill, Google for Developers, Rungta International Skills University, mentors, faculty and the organizing team.

**Application:** https://duespilot.herositepro.com/

**Repository:** https://github.com/sumit1004/Duespilot-Prompt-War

### Less chasing. More doing.
