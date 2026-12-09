# DuesPilot AI

### Less chasing. More doing.

**An autonomous business operations agent for Indian MSMEs.**

DuesPilot AI helps small-business owners recover overdue payments, communicate with buyers, verify financial outcomes and coordinate everyday workforce operations through responsible, context-aware automation.

[![Quality Workflow](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml)

<<<<<<< HEAD

> DuesPilot turns an overdue invoice into a contr# DuesPilot AI

### Less chasing. More doing.

**An autonomous business operations agent for Indian MSMEs.**

DuesPilot AI helps small-business owners recover overdue payments, communicate with buyers, verify financial outcomes and coordinate everyday workforce operations through responsible, context-aware automation.

[![Quality Workflow](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml)

[Live Application](https://duespilot.herositepro.com/) · [Interactive Demo](docs/DEMO.md) · [Verified CI Results](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48382636780) · [Architecture](docs/ARCHITECTURE.md) · [Security](SECURITY.md) · [Testing](docs/TESTING.md)

**PromptWars × Rungta University**

**Selected Challenge: Autonomous Systems — Build an AI Agent That Gets Things Done**

---

## Engineering at a Glance

The latest verified application release passed the complete GitHub Actions quality workflow.

| Quality metric                      | Verified result |
| ----------------------------------- | --------------: |
| Unit tests                          |    64/64 passed |
| Integration tests                   |    61/61 passed |
| Combined automated tests            |  125/125 passed |
| Failed tests                        |               0 |
| Skipped tests                       |               0 |
| Backend line coverage               |          81.55% |
| Backend branch coverage             |          72.01% |
| Backend function coverage           |          80.34% |
| Browser regression                  |          Passed |
| Accessibility states audited        |              27 |
| Automated axe violations            |               0 |
| Axe manual-review notices           |               0 |
| Dependency vulnerabilities reported |               0 |
| ESLint and formatting               |          Passed |
| Frontend secret scanning            |          Passed |
| Production build                    |          Passed |
| Benchmark errors                    |               0 |

**Verified application commit:** `618af5763f349ae05563bfa8f4bf52ce5f1f675a`

**Verification:** [GitHub Actions Quality Workflow #18](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48382636780)

These results represent automated verification against isolated test environments and controlled provider fixtures. They do not establish complete test coverage, independent security certification or live-provider availability.

**Deployment status:** The application source has passed CI. The latest hosted release and public end-to-end acceptance must be verified separately before submission.

---

## 1. The Problem

Imagine a small design agency completing a ₹65,000 client project on time, only to spend several weeks chasing payment while salaries, expenses and new deadlines keep approaching.

For small-business owners, overdue payments are not simply an accounting problem. They affect working capital, operational planning, workforce commitments and business growth.

Traditional spreadsheets and dashboards help owners identify pending work, but the owner must still decide what to do, communicate with buyers, verify payments and manage exceptions.

DuesPilot addresses this execution gap.

### Market context

| Public evidence                                                                           |            Scale |
| ----------------------------------------------------------------------------------------- | ---------------: |
| Estimated funds locked in delayed MSME payments                                           |  ₹8.1 lakh crore |
| MSME and informal micro-enterprise registrations, reported snapshot dated 8 December 2026 |      10.32 crore |
| MSME Samadhaan applications in the cited government report                                |         2,56,892 |
| Amount involved in those applications                                                     | ₹55,244.31 crore |

Sources: [Economic Survey estimate reported by PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3) and [Ministry of MSME Dashboard](https://dashboard.msme.gov.in/).

These figures establish the scale of the underlying problem. They do not represent DuesPilot's customer base, recovered revenue or validated market share.

### Target users

- Small-business owners and Indian MSMEs.
- Freelancers and service agencies.
- Suppliers, contractors and wholesalers.
- Businesses managing receivables through spreadsheets, email and WhatsApp.
- Owner-led businesses coordinating small workforces.

### Our objective

Make intelligent, responsible business automation accessible to organizations that cannot afford dedicated collections and operations teams.

---

## 2. The Solution

Most business software tells you what needs to be done.

**DuesPilot is designed to take authorized action.**

The system combines contextual AI reasoning with deterministic business rules, persistent scheduling, external tools, verified financial records and human oversight.

Its primary autonomous lifecycle is:

**Observe → Reason → Act → Verify → Adapt**

Unlike a conventional AI chatbot, DuesPilot maintains operational state, executes eligible actions, observes outcomes and determines what should happen next.

The owner retains control over sensitive, uncertain or unauthorized actions.

---

## 3. Try DuesPilot in Two Minutes

Open the [hosted application](https://duespilot.herositepro.com/) when available, or run the project locally.

1. Select **Explore Demo**.
2. Enter the isolated fictional **Horizon Digital** workspace.
3. Review an overdue invoice and its recovery state.
4. Select **Run Demo Workflow**.
5. Observe the agent's actions, synthetic buyer interaction, simulated payment event and updated financial state.
6. Explore the recovery timeline and recorded decisions.
7. Try AI Copilot instructions such as:
   - `show pending invoices`
   - `show today's attendance`
   - `show pending salaries`
   - `show open tasks`
   - `show business summary`
8. Explore Workforce, Cash Flow and Reports.
9. Select **Reset Demo** to restore synthetic records or **Exit Demo** to end the session.

### Safe evaluation environment

The public Demo Mode requires no private provider credentials.

Each demo visitor receives an isolated synthetic workspace. Demo actions execute application logic but simulate external provider effects.

The demo does not send real emails, contact real WhatsApp accounts, invoke live Gemini services, transfer money or access an owner's private workspace.

Read the complete [Demo Guide](docs/DEMO.md).

---

## 4. Autonomous Agent Architecture

```mermaid
flowchart TD
    O[Observe invoice, schedule or buyer reply] --> P{Policy and eligibility}
    P -->|Blocked or uncertain| H[Owner review]
    P -->|Eligible| D{Clear supported intent?}
    D -->|Yes| T[Deterministic decision]
    D -->|Ambiguous| G[Bounded Gemini reasoning]
    T --> V[Validate tool and arguments]
    G --> V
    V --> A{Authorized execution?}
    A -->|Approval required| H
    A -->|Authorized| E[Execute eligible tool]
    H -->|Owner approves eligible action| E
    E --> R[Observe provider or buyer response]
    R --> F{Verified financial outcome?}
    F -->|Yes| L[Update transactional ledger]
    F -->|No| C[Record promise, dispute or retry]
    L --> S{Fully settled?}
    S -->|Yes| X[Stop routine collections]
    S -->|No| N[Calculate next action]
    C --> N
    N --> O
```

### Context-aware decision making

The agent evaluates invoice status, outstanding balance, communication history, buyer intent, payment evidence, workspace policy and available provider capabilities.

| Observed situation                 | Agent response                                             |
| ---------------------------------- | ---------------------------------------------------------- |
| Eligible overdue invoice           | Prepare or send an authorized follow-up                    |
| Buyer requests outstanding balance | Respond using current invoice records                      |
| Buyer requests original invoice    | Prepare an authorized document resend                      |
| Buyer requests a payment link      | Create or reuse an eligible payment link                   |
| Buyer promises a payment date      | Record commitment and schedule follow-up                   |
| Buyer claims payment               | Seek verification without prematurely crediting the ledger |
| Buyer raises a dispute             | Hold inappropriate collection actions and request review   |
| Partial payment is verified        | Update the remaining balance                               |
| Full settlement is verified        | Stop routine collections                                   |
| Payment recording fails            | Preserve ledger integrity and support controlled retry     |
| Delivery outcome is uncertain      | Prevent blind duplicate sending and request review         |
| Commitment is missed               | Create an owner review task                                |
| AI or provider is unavailable      | Use supported fallback, retry or review paths              |

### Hybrid intelligence

Routine, supported instructions use deterministic logic to avoid unnecessary Gemini calls.

Ambiguous buyer messages use bounded Gemini reasoning and structured responses. Model-generated tool arguments are validated and authorized by the backend before execution.

The model cannot directly execute arbitrary SQL, shell commands, network requests or unauthorized tools.

### Human oversight

The owner can configure manual approval or policy-controlled automatic recovery, apply invoice-level overrides, pause collection activity and review exceptions.

Financial balances are updated from verified records, never from an AI-generated assertion or buyer message alone.

See [Agent Design](docs/AGENT_DESIGN.md).

---

## 5. Complete Product Capabilities

### Intelligent receivables and invoice ingestion

- Manual invoice creation and editing.
- Drag-and-drop, multi-file PDF, CSV, XLS and XLSX imports.
- JPG, JPEG, PNG and WebP invoice photo extraction.
- Gemini-assisted document understanding.
- Review and correction before import confirmation.
- Duplicate detection, file validation and row-level errors.
- Original document retention and authorized downloads.
- Invoice lifecycle, overdue tracking and recovery policy management.

Image preview and provider-unavailable manual-review behavior are covered by isolated regression tests. Live extraction quality depends on Gemini configuration and availability.

### Autonomous payment recovery

- Scheduled overdue detection and follow-up planning.
- Contextual buyer-response interpretation.
- Manual and automatic recovery policies.
- Two-way Gmail SMTP/IMAP communication.
- WhatsApp Web communication with linked-device authorization.
- Payment commitments, disputes and owner review.
- Configurable reminder intervals, language and tone.
- Recovery evidence reports and persistent activity history.
- Retry handling, bounded AI usage and duplicate-action protection.

### Verified payment reconciliation

- Razorpay Test and Live Mode configuration.
- Authorized payment-link creation and reuse.
- Signed callback and webhook verification.
- Provider-status polling where configured.
- Exact partial and full payment accounting.
- Duplicate-payment and overpayment protection.
- Refund and dispute reconciliation.
- Transaction rollback and controlled retry.
- Receipt and payment evidence generation.
- Automatic stop conditions following verified settlement.

Financial calculations use exact paise arithmetic and transactional ledger updates.

### Workforce operations

- Worker directory and Excel/CSV import.
- Individual and bulk task assignment.
- Deadlines, progress updates and owner review.
- Worker attachments and notifications.
- Immediate and scheduled communication campaigns.
- WhatsApp Web linked-device workflows.
- Optional WhatsApp Cloud API adapter.
- Consent, delivery status, retry and pause controls.

### Smart attendance and payroll

- Location-assisted check-in and check-out.
- Short-lived attendance links.
- Geofence, location accuracy and registered-sender checks.
- Owner-reviewed attendance exceptions.
- Attendance records and export.
- Monthly payroll records.
- Partial and full salary payment records.
- Payment references and payroll visibility.

Attendance uses location evidence and cannot guarantee physical presence or eliminate device spoofing. Payroll records external payments; it does not initiate bank payouts.

### Business intelligence

- Unified business overview.
- Receivables and payroll commitments.
- Cash-flow projections and shortage indicators.
- Business reports and PDF exports.
- Scheduled reporting.
- Agent activity timeline.
- Estimated time saved from recorded automation.

Cash projections and time-saved figures are estimates derived from documented assumptions, not measured commercial outcomes.

### AI Copilot

The conversational Copilot supports contextual business instructions using deterministic command handling and bounded Gemini reasoning.

Supported workflows include invoice summaries, business summaries, attendance, tasks, payroll and reports.

The system also supports configured voice input and verified owner WhatsApp commands. Worker messages cannot grant owner-level authorization.

---

## 6. Google Ecosystem

Google technology is central to DuesPilot's reasoning layer and AI-assisted engineering workflow.

| Google technology              | Role in DuesPilot                                                  |
| ------------------------------ | ------------------------------------------------------------------ |
| Google Antigravity             | AI-assisted development, debugging, testing and engineering        |
| Gemini API                     | Contextual reasoning, structured interpretation and tool selection |
| Gemini multimodal capabilities | Document and invoice image understanding                           |
| Gemini Audio                   | Voice-to-text Copilot input                                        |
| Gmail                          | Buyer and business communication through SMTP/IMAP                 |
| Firebase Authentication        | Google sign-in and workspace identity integration                  |
| Google Sheets API              | Spreadsheet import and export                                      |
| Google Drive API               | Authorized document import and report storage                      |
| Google Docs API                | Editable business and recovery reports                             |
| Google Calendar API            | Per-record payment commitments and task deadlines                  |
| Google Maps                    | Optional attendance and geofence visualization                     |

### Integration boundaries

- Google sign-in and Google Workspace authorization are separate operations.
- Workspace OAuth requires explicit user consent and appropriate granted scopes.
- OAuth client secrets remain in server-side token exchanges.
- Refresh-token reuse is restricted to the same verified Google account.
- OAuth state expiry, replay prevention and cross-workspace isolation are regression-tested.
- MySQL remains the authoritative source of operational and financial data.

Live integrations require authorized credentials, enabled APIs and provider availability. Automated tests use controlled fixtures.

Firebase Cloud Messaging, automatic Calendar synchronization and the Gmail REST API adapter remain deferred.

See [Google Integrations](docs/GOOGLE_INTEGRATIONS.md).

---

## 7. Technical Architecture

```mermaid
flowchart LR
    Owner[Business Owner] --> UI[React Frontend]
    Buyer[Buyer] --> Inbox[Gmail / WhatsApp]
    Worker[Worker] --> AT[Attendance Gateway]

    UI --> API[Express API]
    Inbox --> API
    AT --> API

    API --> Auth[Session and Authorization]
    Auth --> Agent[Autonomous Agent]
    Auth --> Ops[Business Operations]
    Scheduler[Persistent Scheduler] --> Agent

    Agent --> Gemini[Gemini API]
    Agent --> Policy[Policy and Tool Validation]
    Policy --> Tools[Authorized Execution Tools]

    Tools --> Mail[Gmail]
    Tools --> WA[WhatsApp]
    Tools --> Pay[Razorpay]

    Pay --> Ledger[Verified Financial Ledger]
    Ledger --> DB[(MySQL)]

    Ops --> DB
    Agent --> DB
    Auth --> DB
```

### Technology stack

| Layer                   | Technology                                       |
| ----------------------- | ------------------------------------------------ |
| Frontend                | React, JSX, Vite, CSS, React Router              |
| Backend                 | Node.js, Express                                 |
| Database                | MySQL, mysql2                                    |
| AI                      | Google Gemini SDK                                |
| Scheduling              | node-cron                                        |
| Authentication          | bcrypt, express-session, Firebase Authentication |
| Email                   | Nodemailer, ImapFlow, mailparser                 |
| WhatsApp                | whatsapp-web.js, Puppeteer                       |
| Payments                | Razorpay                                         |
| Documents               | PDFKit, PDF parsing, SheetJS                     |
| Validation and security | Zod, Helmet, rate limiting                       |
| Testing                 | Node.js test runner, Supertest, Playwright, axe  |
| Code quality            | ESLint, Prettier                                 |
| Continuous integration  | GitHub Actions                                   |

### Repository structure

```text
Duespilot-Prompt-War/
├── .github/workflows/     # Continuous integration
├── backend/
│   ├── agent.js           # Autonomous decision execution
│   ├── ai.js              # Gemini integration
│   ├── policy.js          # Communication and approval policy
│   ├── jobs.js            # Scheduling and lifecycle management
│   ├── auth.js            # Authentication and sessions
│   ├── ledger.js          # Transactional financial records
│   ├── razorpay.js        # Payment integration and verification
│   ├── ingest.js          # Invoice and document ingestion
│   ├── mail.js            # Gmail communication
│   ├── operations.js      # Business operations
│   ├── workforce/        # Worker and messaging workflows
│   ├── scripts/          # Database maintenance
│   └── schema.sql        # Database schema
├── frontend/src/          # User interface and route modules
├── tests/                 # Automated regression suites
├── scripts/               # Startup and diagnostics
├── docs/                  # Architecture and verification evidence
├── SECURITY.md
├── DEPLOYMENT.md
├── package.json
└── README.md
```

---

## 8. Security and Responsible Autonomy

DuesPilot treats browser input, uploaded documents, incoming messages, location readings, provider responses and AI-generated actions as untrusted.

### Implemented controls

- bcrypt password hashing and session regeneration.
- HTTP-only cookies and secure production cookie configuration.
- CSRF and origin validation.
- Workspace-scoped authorization.
- Parameterized SQL queries.
- Zod request and tool argument validation.
- Restricted AI tool execution.
- Signed payment-event verification.
- Exact transactional financial updates.
- Replay and duplicate-action protection.
- OAuth token encryption and state validation.
- File upload size and format restrictions.
- Spreadsheet formula-injection protection.
- Rate limits and controlled retries.
- Narrow reverse-proxy trust configuration.
- Redaction of sensitive provider errors.
- Bounded attendance health probes.
- Server-side isolation of synthetic demo workspaces.

### Credential management

Private environment variables, database backups, WhatsApp browser profiles and real customer information must remain outside Git.

An OAuth credential exposure identified during development was corrected. Any previously exposed Google Workspace OAuth client secret must be rotated before restoring that integration.

### Security verification

The final CI run passed both dependency audits, frontend secret-marker scanning and the latest-commit Gitleaks scan.

A separate local full-history Gitleaks scan reported zero unignored findings across the 14 commits reachable at the time of that scan. Historical synthetic fixture exceptions are narrowly fingerprint-scoped and documented.

These checks do not replace operational security review or independent penetration testing.

See [Security Policy](SECURITY.md).

---

## 9. Efficiency and Reliability

DuesPilot uses a hybrid architecture to minimize unnecessary AI usage while preserving reliable business execution.

### Implemented optimizations

- Deterministic paths require zero Gemini calls for supported routine intents in tested fixtures.
- Bounded reasoning and AI request budgets.
- Controlled retry and circuit-breaker behavior.
- Deduplicated inbound messages and provider events.
- Reuse of eligible payment links.
- Persistent recovery and notification scheduling.
- Route-level frontend lazy loading.
- Serialized financial transactions.
- Graceful scheduler shutdown and active-work draining.
- Health-probe deadlines and response-size limits.

### Frontend bundle improvement

| Environment                             | Before optimization | Final application |
| --------------------------------------- | ------------------: | ----------------: |
| Local Windows minified largest JS chunk |           513.18 kB |         362.68 kB |
| Local Windows gzip largest JS chunk     |           148.66 kB |         111.27 kB |
| Linux CI minified largest JS chunk      |           862.42 kB |         624.94 kB |
| Linux CI gzip largest JS chunk          |           226.29 kB |         178.48 kB |

The largest chunk decreased by approximately **29.3% locally** and **27.5% in Linux CI** compared with the respective earlier builds.

The remaining Linux chunk-size warning is documented rather than suppressed.

### Final CI microbenchmark

| Operation                          | Iterations |    Median |       P95 | Errors |
| ---------------------------------- | ---------: | --------: | --------: | -----: |
| Money and date helpers             |    100,000 | 0.0244 ms | 0.0509 ms |      0 |
| Express loopback liveness requests |        100 | 0.3985 ms | 1.2366 ms |      0 |

These are controlled microbenchmarks, not production load tests or measurements of external provider throughput.

---

## 10. Testing and Verification

The application uses multiple independent verification layers.

### Final automated results

| Verification                        | Result                        |
| ----------------------------------- | ----------------------------- |
| Unit testing                        | 64/64 passed                  |
| MySQL-backed integration testing    | 61/61 passed                  |
| Combined backend test suite         | 125/125 passed                |
| Browser regression                  | Passed                        |
| Accessibility and responsive checks | Passed                        |
| Database initialization             | Passed                        |
| Application-wide lint               | Passed                        |
| Formatting verification             | Passed                        |
| Production frontend build           | Passed                        |
| Frontend secret-marker scan         | Passed                        |
| Full dependency audit               | Zero reported vulnerabilities |
| Production dependency audit         | Zero reported vulnerabilities |
| CI secret scanning                  | Passed                        |
| Deterministic benchmark             | Zero errors                   |

### Coverage progression

| Metric            | Earlier 108-test CI release | Final 125-test CI release |
| ----------------- | --------------------------: | ------------------------: |
| Line coverage     |                      77.84% |                    81.55% |
| Branch coverage   |                      71.01% |                    72.01% |
| Function coverage |                      76.48% |                    80.34% |

The coverage command enforces minimum thresholds of 80% lines, 71% branches and 79% functions.

Coverage remains below the aspirational engineering targets. Difficult and uncovered application modules remain included in the backend coverage scope.

### Meaningful regression scenarios

- Authentication, session handling and CSRF protection.
- Cross-workspace isolation.
- Untrusted buyer and AI instructions.
- Manual and automatic recovery modes.
- Deterministic AI fast paths.
- Gemini failure and retry handling.
- Scheduled reminders and missed commitments.
- Scheduler overlap, shutdown and recovery.
- Verified payment reconciliation and transaction rollback.
- Duplicate and forged provider events.
- Invoice import validation and upload restrictions.
- WhatsApp and email workflow reliability.
- Google OAuth expiry, replay and account isolation.
- Firebase identity and account linking.
- Attendance readiness and interrupted health responses.
- Demo entry, isolation, reset and exit.
- Responsive and accessible browser interactions.

### Continuous integration

GitHub Actions installs locked dependencies, initializes a dedicated MySQL QA database, runs tests, checks coverage, builds production assets, performs browser and accessibility verification and uploads measurement reports.

**Final successful workflow:** [Quality Workflow #18](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48382636780).

See [Testing Documentation](docs/TESTING.md) and [Evaluation Evidence](docs/EVALUATION_EVIDENCE.md) for historical local measurements and detailed test scenarios. The final GitHub workflow linked above is the source of truth for the latest CI measurements.

---

## 11. Accessibility and Inclusive Design

DuesPilot is designed for practical use across desktop and mobile devices.

### Implemented and tested

- Semantic forms and accessible control names.
- Keyboard-operated integration disclosures.
- Responsive navigation and mobile drawers.
- Focus trapping and restoration.
- Semantic table structures.
- Accessible error and status presentation.
- Responsive invoice and workforce workflows.
- Voice input where configured.
- Browser regression at representative viewport widths.

The final browser and accessibility suites reported:

- **27 audited states.**
- **0 automated axe violations.**
- **0 axe manual-review notices.**

These results cover the audited application states. Dedicated manual screen-reader and browser-zoom reviews remain outstanding.

Zero automated findings do not constitute complete WCAG certification.

---

## 12. Installation and Local Setup

### Requirements

- Node.js 24.12.0 or newer; CI uses Node.js 24.15.0.
- npm.
- MySQL 8 or verified compatible MariaDB.
- Git.

Optional live integrations require separately authorized provider accounts and credentials.

### Clone the repository

```bash
git clone https://github.com/sumit1004/Duespilot-Prompt-War.git
cd Duespilot-Prompt-War
npm ci
```

### Configure the environment

On Windows PowerShell:

```powershell
if (-not (Test-Path backend/.env)) {
    Copy-Item backend/.env.example backend/.env
}
```

Configure the private `backend/.env` file using [the environment example](backend/.env.example).

Required local configuration includes:

- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `SESSION_SECRET`

Use a new, randomly generated session secret of at least 32 characters.

For a provider-free local evaluation, leave optional provider credentials unconfigured and disable live email and payment integrations.

Never commit the private environment file.

### Initialize and start

Use a dedicated local development database.

```bash
npm run db:init
npm run dev:local
```

Open:

http://127.0.0.1:5173/

Choose **Explore Demo** to evaluate the application without configuring external providers.

### Production build

```bash
npm run build
npm start
```

Use appropriate production environment configuration, HTTPS, private database connectivity and a persistent process supervisor.

---

## 13. Reproduce the Quality Checks

Create or select a dedicated local QA database named `duespilot_final_qa`. Ensure the configured QA database user has the permissions necessary for isolated tests.

Run the following from Windows PowerShell:

```powershell
$env:DB_NAME = "duespilot_final_qa"
$env:DB_HOST = "127.0.0.1"

npm.cmd test
npm.cmd run lint:all
npm.cmd run format:check
npm.cmd run build
npm.cmd run check:frontend-secrets
npm.cmd run db:qa
npm.cmd run test:integration
npm.cmd run test:coverage

npx.cmd playwright install chromium

npm.cmd run test:browser
npm.cmd run test:accessibility
npm.cmd run benchmark
npm.cmd audit
npm.cmd audit --omit=dev
git diff --check

Remove-Item Env:DB_NAME -ErrorAction SilentlyContinue
Remove-Item Env:DB_HOST -ErrorAction SilentlyContinue
```

Each command must complete successfully.

The QA harness requires an explicitly selected isolated schema ending in `_qa` or `_test`, validates loopback connectivity and disables live provider access.

Never run automated QA against a production database or real customer records.

---

## 14. Deployment

The application uses a single-server Express architecture that serves the built React frontend alongside its APIs.

Current hosted prototype:

https://duespilot.herositepro.com/

The existing hosting provider is MilesWeb. Hosting eligibility must be confirmed against the competition's deployment requirements, including the submission form's Cloud Run URL requirement.

### Production requirements

- Persistent Node.js runtime.
- HTTPS and secure cookies.
- Private MySQL or MariaDB connectivity.
- Appropriate database socket or TCP configuration.
- Restricted reverse-proxy trust.
- Persistent document and WhatsApp session storage.
- Authorized provider configuration.
- One active scheduler and controlled worker lifecycle.

### Health endpoints

| Endpoint             | Purpose                      |
| -------------------- | ---------------------------- |
| `/health/live`       | Application liveness         |
| `/health/ready`      | Database readiness           |
| `/health/attendance` | Attendance service readiness |

Deploy the verified application source, preserve the existing private configuration and take a production backup before switching releases.

Earlier hosted checks reported successful landing-page, liveness and database-readiness responses, while attendance readiness required additional investigation. The final deployment must repeat these checks and verify the complete public demo journey.

See [Deployment and Rollback Guide](DEPLOYMENT.md).

---

## 15. Evaluation Traceability

| Official criterion          | Implementation and evidence                                                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Code Quality                | Modular application architecture, reusable domain operations, simplified scheduler lifecycle, validation, ESLint and formatting           |
| Security                    | Session authorization, CSRF, encrypted OAuth tokens, validated AI tools, payment signatures, transactional accounting and secret scanning |
| Efficiency                  | Deterministic zero-model-call paths, route lazy loading, bounded retries, idempotency and measured benchmarks                             |
| Testing                     | 125 passing automated tests, isolated MySQL integration, enforced coverage thresholds and Playwright regression                           |
| Accessibility               | Responsive design, keyboard navigation, focus restoration and zero automated axe findings across audited states                           |
| Problem Statement Alignment | Persistent autonomous recovery loop with contextual decisions, authorized execution, outcome verification, adaptation and human oversight |

The project demonstrates practical autonomous systems through actual application behavior rather than relying solely on generated text or AI suggestions.

---

## 16. Assumptions and Limitations

- Businesses provide accurate invoice and buyer information.
- Communication occurs through authorized accounts and appropriate consent.
- Live integrations depend on provider credentials, quotas, network access and availability.
- Demo Mode simulates external provider effects.
- WhatsApp Web is an unofficial linked-device integration.
- Payment claims require verification before financial settlement.
- Browser GPS provides location evidence but cannot guarantee physical presence.
- Payroll records payment information and does not transfer funds.
- Cash-flow forecasts and time-saved estimates depend on input assumptions.
- Automated coverage, security and accessibility checks do not guarantee the absence of defects.
- Large application modules retain opportunities for further maintainability improvements.
- Hosted attendance, final production deployment and live-provider acceptance require separate verification.
- Organizer approval of the final hosting destination remains a submission requirement.

DuesPilot is not a replacement for statutory accounting, legal debt recovery services or regulated financial institutions.

---

## 17. Business Vision

DuesPilot aims to make responsible business automation accessible to Indian MSMEs.

A potential subscription model could use workspace-based pricing with tiers for invoices, automation and workforce size.

Future validation would focus on:

- Reducing manual collections effort.
- Improving follow-up timeliness.
- Preventing duplicate financial recording.
- Making disputes and payment commitments visible.
- Helping businesses anticipate cash shortages.
- Measuring actual operational time savings through consent-based pilots.

No commercial traction, customer adoption, recovered revenue or measured business improvement is claimed without supporting evidence.

---

## 18. Engineering Documentation

- [Product Requirements](docs/PRD.md)
- [System Requirements](docs/REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Autonomous Agent Design](docs/AGENT_DESIGN.md)
- [Database Design](docs/DATABASE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Google Integrations](docs/GOOGLE_INTEGRATIONS.md)
- [Testing and Verification](docs/TESTING.md)
- [Evaluation Evidence](docs/EVALUATION_EVIDENCE.md)
- [Interactive Demo](docs/DEMO.md)
- [Security Policy](SECURITY.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Submission Checklist](docs/SUBMISSION_CHECKLIST.md)

---

## Author

**Sumit Kumar**

Built for PromptWars × Rungta University under the challenge **Build an AI Agent That Gets Things Done**.

With gratitude to Hack2skill, Google for Developers, Rungta International Skills University, mentors, faculty and the organizing team.

**GitHub:** https://github.com/sumit1004/Duespilot-Prompt-War

**Application:** https://duespilot.herositepro.com/

---

### DuesPilot AI — Less chasing. More doing.olled, auditable recovery workflow: observe the debt, decide the next action, communicate with the buyer, verify payment and adapt. It also connects cash commitments to the everyday work of running a small business.

=======
[Live Application](https://duespilot.herositepro.com/) · [Interactive Demo](docs/DEMO.md) · [Verified CI Results](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48382636780) · [Architecture](docs/ARCHITECTURE.md) · [Security](SECURITY.md) · [Testing](docs/TESTING.md)

> > > > > > > 5cb5f20f615c5dc61dd8d3f92912ed979112cc21

**PromptWars × Rungta University**

**Selected Challenge: Autonomous Systems — Build an AI Agent That Gets Things Done**

---

## Engineering at a Glance

The latest verified application release passed the complete GitHub Actions quality workflow.

| Quality metric                      | Verified result |
| ----------------------------------- | --------------: |
| Unit tests                          |    64/64 passed |
| Integration tests                   |    61/61 passed |
| Combined automated tests            |  125/125 passed |
| Failed tests                        |               0 |
| Skipped tests                       |               0 |
| Backend line coverage               |          81.55% |
| Backend branch coverage             |          72.01% |
| Backend function coverage           |          80.34% |
| Browser regression                  |          Passed |
| Accessibility states audited        |              27 |
| Automated axe violations            |               0 |
| Axe manual-review notices           |               0 |
| Dependency vulnerabilities reported |               0 |
| ESLint and formatting               |          Passed |
| Frontend secret scanning            |          Passed |
| Production build                    |          Passed |
| Benchmark errors                    |               0 |

**Verified application commit:** `618af5763f349ae05563bfa8f4bf52ce5f1f675a`

**Verification:** [GitHub Actions Quality Workflow #18](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48382636780)

These results represent automated verification against isolated test environments and controlled provider fixtures. They do not establish complete test coverage, independent security certification or live-provider availability.

**Deployment status:** The application source has passed CI. The latest hosted release and public end-to-end acceptance must be verified separately before submission.

---

## 1. The Problem

Imagine a small design agency completing a ₹65,000 client project on time, only to spend several weeks chasing payment while salaries, expenses and new deadlines keep approaching.

For small-business owners, overdue payments are not simply an accounting problem. They affect working capital, operational planning, workforce commitments and business growth.

Traditional spreadsheets and dashboards help owners identify pending work, but the owner must still decide what to do, communicate with buyers, verify payments and manage exceptions.

DuesPilot addresses this execution gap.

### Market context

| Public evidence                                                                           |            Scale |
| ----------------------------------------------------------------------------------------- | ---------------: |
| Estimated funds locked in delayed MSME payments                                           |  ₹8.1 lakh crore |
| MSME and informal micro-enterprise registrations, reported snapshot dated 8 December 2026 |      10.32 crore |
| MSME Samadhaan applications in the cited government report                                |         2,56,892 |
| Amount involved in those applications                                                     | ₹55,244.31 crore |

Sources: [Economic Survey estimate reported by PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3) and [Ministry of MSME Dashboard](https://dashboard.msme.gov.in/).

These figures establish the scale of the underlying problem. They do not represent DuesPilot's customer base, recovered revenue or validated market share.

### Target users

- Small-business owners and Indian MSMEs.
- Freelancers and service agencies.
- Suppliers, contractors and wholesalers.
- Businesses managing receivables through spreadsheets, email and WhatsApp.
- Owner-led businesses coordinating small workforces.

### Our objective

Make intelligent, responsible business automation accessible to organizations that cannot afford dedicated collections and operations teams.

---

## 2. The Solution

Most business software tells you what needs to be done.

**DuesPilot is designed to take authorized action.**

The system combines contextual AI reasoning with deterministic business rules, persistent scheduling, external tools, verified financial records and human oversight.

Its primary autonomous lifecycle is:

**Observe → Reason → Act → Verify → Adapt**

Unlike a conventional AI chatbot, DuesPilot maintains operational state, executes eligible actions, observes outcomes and determines what should happen next.

The owner retains control over sensitive, uncertain or unauthorized actions.

---

## 3. Try DuesPilot in Two Minutes

Open the [hosted application](https://duespilot.herositepro.com/) when available, or run the project locally.

1. Select **Explore Demo**.
2. Enter the isolated fictional **Horizon Digital** workspace.
3. Review an overdue invoice and its recovery state.
4. Select **Run Demo Workflow**.
5. Observe the agent's actions, synthetic buyer interaction, simulated payment event and updated financial state.
6. Explore the recovery timeline and recorded decisions.
7. Try AI Copilot instructions such as:
   - `show pending invoices`
   - `show today's attendance`
   - `show pending salaries`
   - `show open tasks`
   - `show business summary`
8. Explore Workforce, Cash Flow and Reports.
9. Select **Reset Demo** to restore synthetic records or **Exit Demo** to end the session.

### Safe evaluation environment

The public Demo Mode requires no private provider credentials.

Each demo visitor receives an isolated synthetic workspace. Demo actions execute application logic but simulate external provider effects.

The demo does not send real emails, contact real WhatsApp accounts, invoke live Gemini services, transfer money or access an owner's private workspace.

Read the complete [Demo Guide](docs/DEMO.md).

---

## 4. Autonomous Agent Architecture

```mermaid
flowchart TD
    O[Observe invoice, schedule or buyer reply] --> P{Policy and eligibility}
    P -->|Blocked or uncertain| H[Owner review]
    P -->|Eligible| D{Clear supported intent?}
    D -->|Yes| T[Deterministic decision]
    D -->|Ambiguous| G[Bounded Gemini reasoning]
    T --> V[Validate tool and arguments]
    G --> V
    V --> A{Authorized execution?}
    A -->|Approval required| H
    A -->|Authorized| E[Execute eligible tool]
    H -->|Owner approves eligible action| E
    E --> R[Observe provider or buyer response]
    R --> F{Verified financial outcome?}
    F -->|Yes| L[Update transactional ledger]
    F -->|No| C[Record promise, dispute or retry]
    L --> S{Fully settled?}
    S -->|Yes| X[Stop routine collections]
    S -->|No| N[Calculate next action]
    C --> N
    N --> O
```

### Context-aware decision making

The agent evaluates invoice status, outstanding balance, communication history, buyer intent, payment evidence, workspace policy and available provider capabilities.

| Observed situation                 | Agent response                                             |
| ---------------------------------- | ---------------------------------------------------------- |
| Eligible overdue invoice           | Prepare or send an authorized follow-up                    |
| Buyer requests outstanding balance | Respond using current invoice records                      |
| Buyer requests original invoice    | Prepare an authorized document resend                      |
| Buyer requests a payment link      | Create or reuse an eligible payment link                   |
| Buyer promises a payment date      | Record commitment and schedule follow-up                   |
| Buyer claims payment               | Seek verification without prematurely crediting the ledger |
| Buyer raises a dispute             | Hold inappropriate collection actions and request review   |
| Partial payment is verified        | Update the remaining balance                               |
| Full settlement is verified        | Stop routine collections                                   |
| Payment recording fails            | Preserve ledger integrity and support controlled retry     |
| Delivery outcome is uncertain      | Prevent blind duplicate sending and request review         |
| Commitment is missed               | Create an owner review task                                |
| AI or provider is unavailable      | Use supported fallback, retry or review paths              |

### Hybrid intelligence

Routine, supported instructions use deterministic logic to avoid unnecessary Gemini calls.

Ambiguous buyer messages use bounded Gemini reasoning and structured responses. Model-generated tool arguments are validated and authorized by the backend before execution.

The model cannot directly execute arbitrary SQL, shell commands, network requests or unauthorized tools.

### Human oversight

The owner can configure manual approval or policy-controlled automatic recovery, apply invoice-level overrides, pause collection activity and review exceptions.

Financial balances are updated from verified records, never from an AI-generated assertion or buyer message alone.

See [Agent Design](docs/AGENT_DESIGN.md).

---

## 5. Complete Product Capabilities

### Intelligent receivables and invoice ingestion

- Manual invoice creation and editing.
- Drag-and-drop, multi-file PDF, CSV, XLS and XLSX imports.
- JPG, JPEG, PNG and WebP invoice photo extraction.
- Gemini-assisted document understanding.
- Review and correction before import confirmation.
- Duplicate detection, file validation and row-level errors.
- Original document retention and authorized downloads.
- Invoice lifecycle, overdue tracking and recovery policy management.

Image preview and provider-unavailable manual-review behavior are covered by isolated regression tests. Live extraction quality depends on Gemini configuration and availability.

### Autonomous payment recovery

- Scheduled overdue detection and follow-up planning.
- Contextual buyer-response interpretation.
- Manual and automatic recovery policies.
- Two-way Gmail SMTP/IMAP communication.
- WhatsApp Web communication with linked-device authorization.
- Payment commitments, disputes and owner review.
- Configurable reminder intervals, language and tone.
- Recovery evidence reports and persistent activity history.
- Retry handling, bounded AI usage and duplicate-action protection.

### Verified payment reconciliation

- Razorpay Test and Live Mode configuration.
- Authorized payment-link creation and reuse.
- Signed callback and webhook verification.
- Provider-status polling where configured.
- Exact partial and full payment accounting.
- Duplicate-payment and overpayment protection.
- Refund and dispute reconciliation.
- Transaction rollback and controlled retry.
- Receipt and payment evidence generation.
- Automatic stop conditions following verified settlement.

Financial calculations use exact paise arithmetic and transactional ledger updates.

### Workforce operations

- Worker directory and Excel/CSV import.
- Individual and bulk task assignment.
- Deadlines, progress updates and owner review.
- Worker attachments and notifications.
- Immediate and scheduled communication campaigns.
- WhatsApp Web linked-device workflows.
- Optional WhatsApp Cloud API adapter.
- Consent, delivery status, retry and pause controls.

### Smart attendance and payroll

- Location-assisted check-in and check-out.
- Short-lived attendance links.
- Geofence, location accuracy and registered-sender checks.
- Owner-reviewed attendance exceptions.
- Attendance records and export.
- Monthly payroll records.
- Partial and full salary payment records.
- Payment references and payroll visibility.

Attendance uses location evidence and cannot guarantee physical presence or eliminate device spoofing. Payroll records external payments; it does not initiate bank payouts.

### Business intelligence

- Unified business overview.
- Receivables and payroll commitments.
- Cash-flow projections and shortage indicators.
- Business reports and PDF exports.
- Scheduled reporting.
- Agent activity timeline.
- Estimated time saved from recorded automation.

Cash projections and time-saved figures are estimates derived from documented assumptions, not measured commercial outcomes.

### AI Copilot

The conversational Copilot supports contextual business instructions using deterministic command handling and bounded Gemini reasoning.

Supported workflows include invoice summaries, business summaries, attendance, tasks, payroll and reports.

The system also supports configured voice input and verified owner WhatsApp commands. Worker messages cannot grant owner-level authorization.

---

## 6. Google Ecosystem

Google technology is central to DuesPilot's reasoning layer and AI-assisted engineering workflow.

| Google technology              | Role in DuesPilot                                                  |
| ------------------------------ | ------------------------------------------------------------------ |
| Google Antigravity             | AI-assisted development, debugging, testing and engineering        |
| Gemini API                     | Contextual reasoning, structured interpretation and tool selection |
| Gemini multimodal capabilities | Document and invoice image understanding                           |
| Gemini Audio                   | Voice-to-text Copilot input                                        |
| Gmail                          | Buyer and business communication through SMTP/IMAP                 |
| Firebase Authentication        | Google sign-in and workspace identity integration                  |
| Google Sheets API              | Spreadsheet import and export                                      |
| Google Drive API               | Authorized document import and report storage                      |
| Google Docs API                | Editable business and recovery reports                             |
| Google Calendar API            | Per-record payment commitments and task deadlines                  |
| Google Maps                    | Optional attendance and geofence visualization                     |

### Integration boundaries

- Google sign-in and Google Workspace authorization are separate operations.
- Workspace OAuth requires explicit user consent and appropriate granted scopes.
- OAuth client secrets remain in server-side token exchanges.
- Refresh-token reuse is restricted to the same verified Google account.
- OAuth state expiry, replay prevention and cross-workspace isolation are regression-tested.
- MySQL remains the authoritative source of operational and financial data.

Live integrations require authorized credentials, enabled APIs and provider availability. Automated tests use controlled fixtures.

Firebase Cloud Messaging, automatic Calendar synchronization and the Gmail REST API adapter remain deferred.

See [Google Integrations](docs/GOOGLE_INTEGRATIONS.md).

---

## 7. Technical Architecture

```mermaid
flowchart LR
    Owner[Business Owner] --> UI[React Frontend]
    Buyer[Buyer] --> Inbox[Gmail / WhatsApp]
    Worker[Worker] --> AT[Attendance Gateway]

    UI --> API[Express API]
    Inbox --> API
    AT --> API

    API --> Auth[Session and Authorization]
    Auth --> Agent[Autonomous Agent]
    Auth --> Ops[Business Operations]
    Scheduler[Persistent Scheduler] --> Agent

    Agent --> Gemini[Gemini API]
    Agent --> Policy[Policy and Tool Validation]
    Policy --> Tools[Authorized Execution Tools]

    Tools --> Mail[Gmail]
    Tools --> WA[WhatsApp]
    Tools --> Pay[Razorpay]

    Pay --> Ledger[Verified Financial Ledger]
    Ledger --> DB[(MySQL)]

    Ops --> DB
    Agent --> DB
    Auth --> DB
```

### Technology stack

| Layer                   | Technology                                       |
| ----------------------- | ------------------------------------------------ |
| Frontend                | React, JSX, Vite, CSS, React Router              |
| Backend                 | Node.js, Express                                 |
| Database                | MySQL, mysql2                                    |
| AI                      | Google Gemini SDK                                |
| Scheduling              | node-cron                                        |
| Authentication          | bcrypt, express-session, Firebase Authentication |
| Email                   | Nodemailer, ImapFlow, mailparser                 |
| WhatsApp                | whatsapp-web.js, Puppeteer                       |
| Payments                | Razorpay                                         |
| Documents               | PDFKit, PDF parsing, SheetJS                     |
| Validation and security | Zod, Helmet, rate limiting                       |
| Testing                 | Node.js test runner, Supertest, Playwright, axe  |
| Code quality            | ESLint, Prettier                                 |
| Continuous integration  | GitHub Actions                                   |

### Repository structure

```text
Duespilot-Prompt-War/
├── .github/workflows/     # Continuous integration
├── backend/
│   ├── agent.js           # Autonomous decision execution
│   ├── ai.js              # Gemini integration
│   ├── policy.js          # Communication and approval policy
│   ├── jobs.js            # Scheduling and lifecycle management
│   ├── auth.js            # Authentication and sessions
│   ├── ledger.js          # Transactional financial records
│   ├── razorpay.js        # Payment integration and verification
│   ├── ingest.js          # Invoice and document ingestion
│   ├── mail.js            # Gmail communication
│   ├── operations.js      # Business operations
│   ├── workforce/        # Worker and messaging workflows
│   ├── scripts/          # Database maintenance
│   └── schema.sql        # Database schema
├── frontend/src/          # User interface and route modules
├── tests/                 # Automated regression suites
├── scripts/               # Startup and diagnostics
├── docs/                  # Architecture and verification evidence
├── SECURITY.md
├── DEPLOYMENT.md
├── package.json
└── README.md
```

---

## 8. Security and Responsible Autonomy

DuesPilot treats browser input, uploaded documents, incoming messages, location readings, provider responses and AI-generated actions as untrusted.

### Implemented controls

- bcrypt password hashing and session regeneration.
- HTTP-only cookies and secure production cookie configuration.
- CSRF and origin validation.
- Workspace-scoped authorization.
- Parameterized SQL queries.
- Zod request and tool argument validation.
- Restricted AI tool execution.
- Signed payment-event verification.
- Exact transactional financial updates.
- Replay and duplicate-action protection.
- OAuth token encryption and state validation.
- File upload size and format restrictions.
- Spreadsheet formula-injection protection.
- Rate limits and controlled retries.
- Narrow reverse-proxy trust configuration.
- Redaction of sensitive provider errors.
- Bounded attendance health probes.
- Server-side isolation of synthetic demo workspaces.

### Credential management

Private environment variables, database backups, WhatsApp browser profiles and real customer information must remain outside Git.

An OAuth credential exposure identified during development was corrected. Any previously exposed Google Workspace OAuth client secret must be rotated before restoring that integration.

### Security verification

The final CI run passed both dependency audits, frontend secret-marker scanning and the latest-commit Gitleaks scan.

A separate local full-history Gitleaks scan reported zero unignored findings across the 14 commits reachable at the time of that scan. Historical synthetic fixture exceptions are narrowly fingerprint-scoped and documented.

These checks do not replace operational security review or independent penetration testing.

See [Security Policy](SECURITY.md).

---

## 9. Efficiency and Reliability

DuesPilot uses a hybrid architecture to minimize unnecessary AI usage while preserving reliable business execution.

### Implemented optimizations

- Deterministic paths require zero Gemini calls for supported routine intents in tested fixtures.
- Bounded reasoning and AI request budgets.
- Controlled retry and circuit-breaker behavior.
- Deduplicated inbound messages and provider events.
- Reuse of eligible payment links.
- Persistent recovery and notification scheduling.
- Route-level frontend lazy loading.
- Serialized financial transactions.
- Graceful scheduler shutdown and active-work draining.
- Health-probe deadlines and response-size limits.

### Frontend bundle improvement

| Environment                             | Before optimization | Final application |
| --------------------------------------- | ------------------: | ----------------: |
| Local Windows minified largest JS chunk |           513.18 kB |         362.68 kB |
| Local Windows gzip largest JS chunk     |           148.66 kB |         111.27 kB |
| Linux CI minified largest JS chunk      |           862.42 kB |         624.94 kB |
| Linux CI gzip largest JS chunk          |           226.29 kB |         178.48 kB |

The largest chunk decreased by approximately **29.3% locally** and **27.5% in Linux CI** compared with the respective earlier builds.

The remaining Linux chunk-size warning is documented rather than suppressed.

### Final CI microbenchmark

| Operation                          | Iterations |    Median |       P95 | Errors |
| ---------------------------------- | ---------: | --------: | --------: | -----: |
| Money and date helpers             |    100,000 | 0.0244 ms | 0.0509 ms |      0 |
| Express loopback liveness requests |        100 | 0.3985 ms | 1.2366 ms |      0 |

These are controlled microbenchmarks, not production load tests or measurements of external provider throughput.

---

## 10. Testing and Verification

The application uses multiple independent verification layers.

### Final automated results

| Verification                        | Result                        |
| ----------------------------------- | ----------------------------- |
| Unit testing                        | 64/64 passed                  |
| MySQL-backed integration testing    | 61/61 passed                  |
| Combined backend test suite         | 125/125 passed                |
| Browser regression                  | Passed                        |
| Accessibility and responsive checks | Passed                        |
| Database initialization             | Passed                        |
| Application-wide lint               | Passed                        |
| Formatting verification             | Passed                        |
| Production frontend build           | Passed                        |
| Frontend secret-marker scan         | Passed                        |
| Full dependency audit               | Zero reported vulnerabilities |
| Production dependency audit         | Zero reported vulnerabilities |
| CI secret scanning                  | Passed                        |
| Deterministic benchmark             | Zero errors                   |

### Coverage progression

| Metric            | Earlier 108-test CI release | Final 125-test CI release |
| ----------------- | --------------------------: | ------------------------: |
| Line coverage     |                      77.84% |                    81.55% |
| Branch coverage   |                      71.01% |                    72.01% |
| Function coverage |                      76.48% |                    80.34% |

The coverage command enforces minimum thresholds of 80% lines, 71% branches and 79% functions.

Coverage remains below the aspirational engineering targets. Difficult and uncovered application modules remain included in the backend coverage scope.

### Meaningful regression scenarios

- Authentication, session handling and CSRF protection.
- Cross-workspace isolation.
- Untrusted buyer and AI instructions.
- Manual and automatic recovery modes.
- Deterministic AI fast paths.
- Gemini failure and retry handling.
- Scheduled reminders and missed commitments.
- Scheduler overlap, shutdown and recovery.
- Verified payment reconciliation and transaction rollback.
- Duplicate and forged provider events.
- Invoice import validation and upload restrictions.
- WhatsApp and email workflow reliability.
- Google OAuth expiry, replay and account isolation.
- Firebase identity and account linking.
- Attendance readiness and interrupted health responses.
- Demo entry, isolation, reset and exit.
- Responsive and accessible browser interactions.

### Continuous integration

GitHub Actions installs locked dependencies, initializes a dedicated MySQL QA database, runs tests, checks coverage, builds production assets, performs browser and accessibility verification and uploads measurement reports.

**Final successful workflow:** [Quality Workflow #18](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48382636780).

See [Testing Documentation](docs/TESTING.md) and [Evaluation Evidence](docs/EVALUATION_EVIDENCE.md) for historical local measurements and detailed test scenarios. The final GitHub workflow linked above is the source of truth for the latest CI measurements.

---

## 11. Accessibility and Inclusive Design

DuesPilot is designed for practical use across desktop and mobile devices.

### Implemented and tested

- Semantic forms and accessible control names.
- Keyboard-operated integration disclosures.
- Responsive navigation and mobile drawers.
- Focus trapping and restoration.
- Semantic table structures.
- Accessible error and status presentation.
- Responsive invoice and workforce workflows.
- Voice input where configured.
- Browser regression at representative viewport widths.

The final browser and accessibility suites reported:

- **27 audited states.**
- **0 automated axe violations.**
- **0 axe manual-review notices.**

These results cover the audited application states. Dedicated manual screen-reader and browser-zoom reviews remain outstanding.

Zero automated findings do not constitute complete WCAG certification.

---

## 12. Installation and Local Setup

### Requirements

- Node.js 24.12.0 or newer; CI uses Node.js 24.15.0.
- npm.
- MySQL 8 or verified compatible MariaDB.
- Git.

Optional live integrations require separately authorized provider accounts and credentials.

### Clone the repository

```bash
git clone https://github.com/sumit1004/Duespilot-Prompt-War.git
cd Duespilot-Prompt-War
npm ci
```

### Configure the environment

On Windows PowerShell:

```powershell
if (-not (Test-Path backend/.env)) {
    Copy-Item backend/.env.example backend/.env
}
```

Configure the private `backend/.env` file using [the environment example](backend/.env.example).

Required local configuration includes:

- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `SESSION_SECRET`

Use a new, randomly generated session secret of at least 32 characters.

For a provider-free local evaluation, leave optional provider credentials unconfigured and disable live email and payment integrations.

Never commit the private environment file.

### Initialize and start

Use a dedicated local development database.

```bash
npm run db:init
npm run dev:local
```

Open:

http://127.0.0.1:5173/

Choose **Explore Demo** to evaluate the application without configuring external providers.

### Production build

```bash
npm run build
npm start
```

Use appropriate production environment configuration, HTTPS, private database connectivity and a persistent process supervisor.

---

## 13. Reproduce the Quality Checks

Create or select a dedicated local QA database named `duespilot_final_qa`. Ensure the configured QA database user has the permissions necessary for isolated tests.

Run the following from Windows PowerShell:

```powershell
$env:DB_NAME = "duespilot_final_qa"
$env:DB_HOST = "127.0.0.1"

npm.cmd test
npm.cmd run lint:all
npm.cmd run format:check
npm.cmd run build
npm.cmd run check:frontend-secrets
npm.cmd run db:qa
npm.cmd run test:integration
npm.cmd run test:coverage

npx.cmd playwright install chromium

npm.cmd run test:browser
npm.cmd run test:accessibility
npm.cmd run benchmark
npm.cmd audit
npm.cmd audit --omit=dev
git diff --check

Remove-Item Env:DB_NAME -ErrorAction SilentlyContinue
Remove-Item Env:DB_HOST -ErrorAction SilentlyContinue
```

Each command must complete successfully.

The QA harness requires an explicitly selected isolated schema ending in `_qa` or `_test`, validates loopback connectivity and disables live provider access.

Never run automated QA against a production database or real customer records.

---

## 14. Deployment

The application uses a single-server Express architecture that serves the built React frontend alongside its APIs.

Current hosted prototype:

https://duespilot.herositepro.com/

The existing hosting provider is MilesWeb. Hosting eligibility must be confirmed against the competition's deployment requirements, including the submission form's Cloud Run URL requirement.

### Production requirements

- Persistent Node.js runtime.
- HTTPS and secure cookies.
- Private MySQL or MariaDB connectivity.
- Appropriate database socket or TCP configuration.
- Restricted reverse-proxy trust.
- Persistent document and WhatsApp session storage.
- Authorized provider configuration.
- One active scheduler and controlled worker lifecycle.

### Health endpoints

| Endpoint             | Purpose                      |
| -------------------- | ---------------------------- |
| `/health/live`       | Application liveness         |
| `/health/ready`      | Database readiness           |
| `/health/attendance` | Attendance service readiness |

Deploy the verified application source, preserve the existing private configuration and take a production backup before switching releases.

Earlier hosted checks reported successful landing-page, liveness and database-readiness responses, while attendance readiness required additional investigation. The final deployment must repeat these checks and verify the complete public demo journey.

See [Deployment and Rollback Guide](DEPLOYMENT.md).

---

## 15. Evaluation Traceability

| Official criterion          | Implementation and evidence                                                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Code Quality                | Modular application architecture, reusable domain operations, simplified scheduler lifecycle, validation, ESLint and formatting           |
| Security                    | Session authorization, CSRF, encrypted OAuth tokens, validated AI tools, payment signatures, transactional accounting and secret scanning |
| Efficiency                  | Deterministic zero-model-call paths, route lazy loading, bounded retries, idempotency and measured benchmarks                             |
| Testing                     | 125 passing automated tests, isolated MySQL integration, enforced coverage thresholds and Playwright regression                           |
| Accessibility               | Responsive design, keyboard navigation, focus restoration and zero automated axe findings across audited states                           |
| Problem Statement Alignment | Persistent autonomous recovery loop with contextual decisions, authorized execution, outcome verification, adaptation and human oversight |

The project demonstrates practical autonomous systems through actual application behavior rather than relying solely on generated text or AI suggestions.

---

## 16. Assumptions and Limitations

- Businesses provide accurate invoice and buyer information.
- Communication occurs through authorized accounts and appropriate consent.
- Live integrations depend on provider credentials, quotas, network access and availability.
- Demo Mode simulates external provider effects.
- WhatsApp Web is an unofficial linked-device integration.
- Payment claims require verification before financial settlement.
- Browser GPS provides location evidence but cannot guarantee physical presence.
- Payroll records payment information and does not transfer funds.
- Cash-flow forecasts and time-saved estimates depend on input assumptions.
- Automated coverage, security and accessibility checks do not guarantee the absence of defects.
- Large application modules retain opportunities for further maintainability improvements.
- Hosted attendance, final production deployment and live-provider acceptance require separate verification.
- Organizer approval of the final hosting destination remains a submission requirement.

DuesPilot is not a replacement for statutory accounting, legal debt recovery services or regulated financial institutions.

---

## 17. Business Vision

DuesPilot aims to make responsible business automation accessible to Indian MSMEs.

A potential subscription model could use workspace-based pricing with tiers for invoices, automation and workforce size.

Future validation would focus on:

- Reducing manual collections effort.
- Improving follow-up timeliness.
- Preventing duplicate financial recording.
- Making disputes and payment commitments visible.
- Helping businesses anticipate cash shortages.
- Measuring actual operational time savings through consent-based pilots.

No commercial traction, customer adoption, recovered revenue or measured business improvement is claimed without supporting evidence.

---

## 18. Engineering Documentation

- [Product Requirements](docs/PRD.md)
- [System Requirements](docs/REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Autonomous Agent Design](docs/AGENT_DESIGN.md)
- [Database Design](docs/DATABASE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Google Integrations](docs/GOOGLE_INTEGRATIONS.md)
- [Testing and Verification](docs/TESTING.md)
- [Evaluation Evidence](docs/EVALUATION_EVIDENCE.md)
- [Interactive Demo](docs/DEMO.md)
- [Security Policy](SECURITY.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Submission Checklist](docs/SUBMISSION_CHECKLIST.md)

---

## Author

**Sumit Kumar**

Built for PromptWars × Rungta University under the challenge **Build an AI Agent That Gets Things Done**.

With gratitude to Hack2skill, Google for Developers, Rungta International Skills University, mentors, faculty and the organizing team.

**GitHub:** https://github.com/sumit1004/Duespilot-Prompt-War

**Application:** https://duespilot.herositepro.com/

---

### DuesPilot AI — Less chasing. More doing.
