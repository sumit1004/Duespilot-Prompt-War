# DuesPilot AI

### Less chasing. More doing.

**An autonomous business operations agent for Indian MSMEs.**

DuesPilot AI transforms overdue invoices into controlled, context-aware recovery workflows. It identifies pending payments, interprets buyer responses, executes authorized actions, verifies financial outcomes and adapts its next decision.

Workforce coordination, payroll visibility and cash-flow intelligence support the same business owner.

**PromptWars × Rungta University**

**Selected Challenge: Autonomous Systems — Build an AI Agent That Gets Things Done**

[Live Application](https://duespilot.herositepro.com/) · [Demo Guide](docs/DEMO.md) · [Architecture](docs/ARCHITECTURE.md) · [Testing](docs/TESTING.md) · [Security](SECURITY.md)

[![Quality Workflow](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml)

---

## Engineering at a Glance

The published application baseline has passed the complete GitHub Actions quality workflow.

| Engineering metric                  | Verified CI result |
| ----------------------------------- | -----------------: |
| Unit tests                          |              64/64 |
| Integration tests                   |              61/61 |
| Combined automated tests            |            125/125 |
| Failed or skipped tests             |                  0 |
| Backend line coverage               |             81.51% |
| Backend branch coverage             |             72.01% |
| Backend function coverage           |             80.34% |
| Browser regression                  |             Passed |
| Accessibility states audited        |                 27 |
| Automated axe violations            |                  0 |
| Axe manual-review notices           |                  0 |
| Reported dependency vulnerabilities |                  0 |
| Lint and formatting                 |             Passed |
| Production build                    |             Passed |
| Frontend secret scanning            |             Passed |
| Linux CI largest JS chunk reduction |              27.5% |

**Verified baseline commit:** `e096bdb44721da97d1cf2cfba15f35b16c408457`

[View successful GitHub Actions workflow](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48391265157)

### Latest engineering candidate

The subsequent local engineering candidate reports:

- **128 combined automated tests passed.**
- **81.70% backend line coverage.**
- **71.89% backend branch coverage.**
- **80.73% backend function coverage.**
- MySQL and MariaDB integration verification.
- Successful browser and accessibility regression.

These are local candidate measurements and must not be represented as published CI or production verification until the corresponding release is committed, tested and deployed.

See [Testing Evidence](docs/TESTING.md) for reproduction commands and detailed measurements.

---

## 1. The Problem

Imagine completing a ₹65,000 client project on time, only to spend weeks chasing payment while salaries, operating expenses and new deadlines keep approaching.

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

| Google technology              | Role                                                  |
| ------------------------------ | ----------------------------------------------------- |
| Google Antigravity             | AI-assisted engineering, debugging and iteration      |
| Gemini API                     | Context-aware reasoning and structured interpretation |
| Gemini multimodal capabilities | Invoice and document understanding                    |
| Gemini Audio                   | Configured voice-to-text interaction                  |
| Gmail                          | Buyer communication through SMTP/IMAP                 |
| Firebase Authentication        | Google sign-in and identity integration               |
| Google Sheets API              | Spreadsheet import and export                         |
| Google Drive API               | Authorized document and report operations             |
| Google Docs API                | Editable business reports                             |
| Google Calendar API            | Supported payment commitments and task deadlines      |
| Google Maps                    | Optional attendance visualization                     |

Google sign-in and Workspace authorization are separate operations.

Workspace integrations require explicit consent, appropriate scopes and authorized credentials. OAuth client secrets remain server-side.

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

| Environment   | Earlier largest JS chunk | Optimized chunk |
| ------------- | -----------------------: | --------------: |
| Local Windows |                513.18 kB |       362.68 kB |
| Linux CI      |                862.42 kB |       624.94 kB |

The largest Linux CI JavaScript chunk decreased by approximately **27.5%**.

The remaining bundle warning is documented rather than suppressed.

Controlled benchmarks report zero errors. These measurements do not represent production load testing or external provider throughput.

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

The latest local candidate also reports MySQL and MariaDB integration runs to address database compatibility differences between development and hosting environments.

Automated tests use controlled provider fixtures and isolated QA records. Live provider acceptance is a separate verification activity.

[Detailed Testing Results](docs/TESTING.md)

---

## 11. Accessibility

The application supports responsive interfaces, keyboard navigation, accessible controls, semantic forms and focus management.

The published CI baseline passed accessibility verification across **27 audited states**, reporting:

- **Zero automated axe violations.**
- **Zero axe manual-review notices.**

Automated checks do not establish complete WCAG conformance. Dedicated manual screen-reader and browser-zoom verification remain separate activities.

---

## 12. Evaluation Traceability

| Evaluation criterion        | Implementation and evidence                                                                                                |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Code Quality                | Separated business policies, provider adapters, validation, scheduler lifecycle and automated lint                         |
| Security                    | Workspace isolation, secure sessions, OAuth protection, validated AI actions, payment signatures and transactional records |
| Efficiency                  | Deterministic AI paths, bounded retries, lazy loading, duplicate-action prevention and measured benchmarks                 |
| Testing                     | 125 verified CI tests, additional local candidate tests, coverage enforcement and browser regression                       |
| Accessibility               | Responsive layouts, keyboard support, focus restoration and automated axe verification                                     |
| Problem Statement Alignment | Persistent autonomous execution, contextual decisions, authorized tools, outcome verification and owner oversight          |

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
- The local engineering candidate requires successful CI and hosted acceptance before it can be described as a deployed release.

No recovered revenue, customer adoption or measured commercial impact is claimed without supporting evidence.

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
