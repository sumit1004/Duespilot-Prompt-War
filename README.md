# DuesPilot AI

**An autonomous receivables agent for Indian small-business owners.** DuesPilot follows up on overdue invoices, verifies payment outcomes and coordinates workforce tasks.

[![Stable quality workflow](https://github.com/sumit1004/Duespilot-Prompt-War/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48376583635)

[Try the application](https://duespilot.herositepro.com/) · [Interactive demo guide](docs/DEMO.md) · [Agent architecture](docs/AGENT_DESIGN.md) · [Security](SECURITY.md) · [Testing](docs/TESTING.md)

**PromptWars × Rungta University | Challenge 1: Autonomous Systems — Build an AI Agent That Gets Things Done**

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

| Quality metric | Verified result |
| --- | ---: |
| Unit tests | 64/64 passed |
| Integration tests | 61/61 passed |
| Combined automated tests | 125/125 passed |
| Failed tests | 0 |
| Skipped tests | 0 |
| Backend line coverage | 81.55% |
| Backend branch coverage | 72.01% |
| Backend function coverage | 80.34% |
| Browser regression | Passed |
| Accessibility states audited | 27 |
| Automated axe violations | 0 |
| Axe manual-review notices | 0 |
| Dependency vulnerabilities reported | 0 |
| ESLint and formatting | Passed |
| Frontend secret scanning | Passed |
| Production build | Passed |
| Benchmark errors | 0 |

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

| Public evidence | Scale |
| --- | ---: |
| Estimated funds locked in delayed MSME payments | ₹8.1 lakh crore |
| MSME and informal micro-enterprise registrations, reported snapshot dated 8 December 2026 | 10.32 crore |
| MSME Samadhaan applications in the cited government report | 2,56,892 |
| Amount involved in those applications | ₹55,244.31 crore |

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

| Observed situation | Agent response |
| --- | --- |
| Eligible overdue invoice | Prepare or send an authorized follow-up |
| Buyer requests outstanding balance | Respond using current invoice records |
| Buyer requests original invoice | Prepare an authorized document resend |
| Buyer requests a payment link | Create or reuse an eligible payment link |
| Buyer promises a payment date | Record commitment and schedule follow-up |
| Buyer claims payment | Seek verification without prematurely crediting the ledger |
| Buyer raises a dispute | Hold inappropriate collection actions and request review |
| Partial payment is verified | Update the remaining balance |
| Full settlement is verified | Stop routine collections |
| Payment recording fails | Preserve ledger integrity and support controlled retry |
| Delivery outcome is uncertain | Prevent blind duplicate sending and request review |
| Commitment is missed | Create an owner review task |
| AI or provider is unavailable | Use supported fallback, retry or review paths |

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

| Google technology | Role in DuesPilot |
| --- | --- |
| Google Antigravity | AI-assisted development, debugging, testing and engineering |
| Gemini API | Contextual reasoning, structured interpretation and tool selection |
| Gemini multimodal capabilities | Document and invoice image understanding |
| Gemini Audio | Voice-to-text Copilot input |
| Gmail | Buyer and business communication through SMTP/IMAP |
| Firebase Authentication | Google sign-in and workspace identity integration |
| Google Sheets API | Spreadsheet import and export |
| Google Drive API | Authorized document import and report storage |
| Google Docs API | Editable business and recovery reports |
| Google Calendar API | Per-record payment commitments and task deadlines |
| Google Maps | Optional attendance and geofence visualization |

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

| Layer | Technology |
| --- | --- |
| Frontend | React, JSX, Vite, CSS, React Router |
| Backend | Node.js, Express |
| Database | MySQL, mysql2 |
| AI | Google Gemini SDK |
| Scheduling | node-cron |
| Authentication | bcrypt, express-session, Firebase Authentication |
| Email | Nodemailer, ImapFlow, mailparser |
| WhatsApp | whatsapp-web.js, Puppeteer |
| Payments | Razorpay |
| Documents | PDFKit, PDF parsing, SheetJS |
| Validation and security | Zod, Helmet, rate limiting |
| Testing | Node.js test runner, Supertest, Playwright, axe |
| Code quality | ESLint, Prettier |
| Continuous integration | GitHub Actions |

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

| Environment | Before optimization | Final application |
| --- | ---: | ---: |
| Local Windows minified largest JS chunk | 513.18 kB | 362.68 kB |
| Local Windows gzip largest JS chunk | 148.66 kB | 111.27 kB |
| Linux CI minified largest JS chunk | 862.42 kB | 624.94 kB |
| Linux CI gzip largest JS chunk | 226.29 kB | 178.48 kB |

The largest chunk decreased by approximately **29.3% locally** and **27.5% in Linux CI** compared with the respective earlier builds.

The remaining Linux chunk-size warning is documented rather than suppressed.

### Final CI microbenchmark

| Operation | Iterations | Median | P95 | Errors |
| --- | ---: | ---: | ---: | ---: |
| Money and date helpers | 100,000 | 0.0244 ms | 0.0509 ms | 0 |
| Express loopback liveness requests | 100 | 0.3985 ms | 1.2366 ms | 0 |

These are controlled microbenchmarks, not production load tests or measurements of external provider throughput.

---

## 10. Testing and Verification

The application uses multiple independent verification layers.

### Final automated results

| Verification | Result |
| --- | --- |
| Unit testing | 64/64 passed |
| MySQL-backed integration testing | 61/61 passed |
| Combined backend test suite | 125/125 passed |
| Browser regression | Passed |
| Accessibility and responsive checks | Passed |
| Database initialization | Passed |
| Application-wide lint | Passed |
| Formatting verification | Passed |
| Production frontend build | Passed |
| Frontend secret-marker scan | Passed |
| Full dependency audit | Zero reported vulnerabilities |
| Production dependency audit | Zero reported vulnerabilities |
| CI secret scanning | Passed |
| Deterministic benchmark | Zero errors |

### Coverage progression

| Metric | Earlier 108-test CI release | Final 125-test CI release |
| --- | ---: | ---: |
| Line coverage | 77.84% | 81.55% |
| Branch coverage | 71.01% | 72.01% |
| Function coverage | 76.48% | 80.34% |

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

| Endpoint | Purpose |
| --- | --- |
| `/health/live` | Application liveness |
| `/health/ready` | Database readiness |
| `/health/attendance` | Attendance service readiness |

Deploy the verified application source, preserve the existing private configuration and take a production backup before switching releases.

Earlier hosted checks reported successful landing-page, liveness and database-readiness responses, while attendance readiness required additional investigation. The final deployment must repeat these checks and verify the complete public demo journey.

See [Deployment and Rollback Guide](DEPLOYMENT.md).

---

## 15. Evaluation Traceability

| Official criterion | Implementation and evidence |
| --- | --- |
| Code Quality | Modular application architecture, reusable domain operations, simplified scheduler lifecycle, validation, ESLint and formatting |
| Security | Session authorization, CSRF, encrypted OAuth tokens, validated AI tools, payment signatures, transactional accounting and secret scanning |
| Efficiency | Deterministic zero-model-call paths, route lazy loading, bounded retries, idempotency and measured benchmarks |
| Testing | 125 passing automated tests, isolated MySQL integration, enforced coverage thresholds and Playwright regression |
| Accessibility | Responsive design, keyboard navigation, focus restoration and zero automated axe findings across audited states |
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

The prototype uses Google Gemini for bounded reasoning, Google Antigravity for AI-assisted engineering, Gmail for buyer communication, and a MySQL-backed execution layer for persistent business state. The public demo uses synthetic records and simulated provider events, not real customer data or money.

**Release status.** The current verified release is tagged `v1.1.0-stable`. The previous release remains tagged `v1.0.0-stable`. The hosted landing page and database readiness responded during read-only checks. Attendance readiness and organizer approval for the MilesWeb URL remain outstanding. For a two-minute walkthrough, select **Explore Demo**, select **Run Demo Workflow**, then review the invoice activity and simulated payment before exiting.

## Contents

- [The problem](#the-problem)
- [Who it serves and the market opportunity](#who-it-serves-and-the-market-opportunity)
- [The solution and market gap](#the-solution-and-market-gap)
- [Try DuesPilot in two minutes](#try-duespilot-in-two-minutes)
- [How the autonomous agent works](#how-the-autonomous-agent-works)
- [Complete product capabilities](#complete-product-capabilities)
- [Google ecosystem](#google-ecosystem)
- [Architecture and technology](#architecture-and-technology)
- [Security, reliability and accessibility](#security-reliability-and-accessibility)
- [Verification evidence](#verification-evidence)
- [Run locally](#run-locally)
- [Deployment and operational limits](#deployment-and-operational-limits)
- [Evaluation traceability](#evaluation-traceability)

## The problem

Imagine a small design agency that delivered a project weeks ago. An invoice for ₹65,000 is now overdue. The owner is checking a spreadsheet, searching old email conversations, sending reminders and trying to work out whether promised payments have actually arrived. Meanwhile, workers need assignments, attendance needs confirmation and salaries are due. Every hour spent chasing an invoice is an hour not spent serving customers.

This is an illustrative scenario, not a customer case study. The underlying problem is real: payment delays reduce available working capital, and fragmented administrative workflows create repeated manual work. Knowing that money is overdue is not the same as collecting it. Receiving a buyer's message saying "paid" is not the same as verifying payment. A tool that merely drafts messages leaves the owner responsible for sending them, tracking responses and deciding what happens next.

**Problem statement:** How can a small business automate repetitive collections and operational tasks while retaining control over money, customer relationships, worker privacy and uncertain outcomes?

## Who it serves and the market opportunity

| Public evidence                                                        |            Scale | Source                                                                                                                                                      |
| ---------------------------------------------------------------------- | ---------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MSME and informal micro-enterprise registrations on Udyam/Udyam Assist |      10.32 crore | [Ministry of MSME dashboard](https://dashboard.msme.gov.in/), snapshot dated 8 December 2026                                                                |
| Estimated funds locked in delayed MSME payments                        |  ₹8.1 lakh crore | Economic Survey 2025–26 estimate, reported in [PIB parliamentary committee release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3) |
| MSME Samadhaan applications in the cited 2026 report                   |         2,56,892 | [PIB parliamentary committee release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3)                                               |
| Amount involved in those applications                                  | ₹55,244.31 crore | Same report                                                                                                                                                 |

These figures establish problem scale, not DuesPilot's addressable software revenue, customer count, or recovery performance. Registrations include informal enterprises and do not imply all businesses need or can pay for this product. Application claims are not necessarily verified or collectible debts.

**Initial users:** Indian B2B service agencies, freelancers with recurring clients, small suppliers, contractors, wholesalers and small manufacturers that issue credit invoices and manage a small workforce. The buyer uses ordinary email or WhatsApp and an authorized payment link rather than needing to learn a new ERP.

**Beachhead hypothesis:** Start with owner-led businesses already managing invoices in spreadsheets and coordinating work through email or WhatsApp. Validate willingness to pay, collection effort and integration requirements in owner interviews and consent-based pilots before expanding.

**Business-model hypothesis:** A subscription per workspace, with usage tiers for invoices, automation and workers. An illustrative bottom-up scenario of 10,000 paying workspaces at ₹999/month would yield approximately ₹11.99 crore annual recurring revenue. This is arithmetic for a hypothetical scenario, not measured TAM, traction, pricing validation or a forecast. Actual serviceable market size requires customer research and segment-specific adoption data.

## The solution and market gap

DuesPilot focuses on the execution gap between records, conversations and outcomes. It is not intended to replace statutory accounting, a bank, a payroll disbursement system or a legal recovery service.

| Workflow pattern                  | Remaining work for the owner                                   | DuesPilot approach                                         |
| --------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------- |
| Spreadsheet or invoice register   | Find overdue items, follow up and reconcile manually           | Scheduled eligibility checks and persistent recovery state |
| Messaging and AI drafting tools   | Copy, send, track and decide the next step                     | Policy-gated delivery and inbound reply interpretation     |
| Payment-link tools                | Match the payment to the correct invoice and handle exceptions | Provider-linked reconciliation and a transactional ledger  |
| Separate workforce and cash tools | Reconcile tasks, attendance and payroll with incoming cash     | Unified owner workspace with cash commitments and reports  |

This is a product positioning comparison of workflow categories, not a claim that named competitors lack these capabilities. The differentiator to validate is the combination of autonomous execution, verified outcomes, exception handling and owner control for small businesses.

### What success means

- Reduce the manual effort per eligible follow-up.
- Reduce the time between an overdue invoice and an authorized reminder.
- Make promises, disputes and uncertain deliveries visible rather than lost in threads.
- Keep verified balances accurate and prevent duplicate settlement.
- Help an owner anticipate cash needs from receivables and payroll obligations.

Measure these outcomes through a pilot against a baseline. No real-world improvement percentage or recovered revenue is claimed. The app's time-saved estimate is derived from recorded automated reminders multiplied by a configurable minutes-per-reminder assumption; it is not a measured time study.

## Try DuesPilot in two minutes

1. Open [duespilot.herositepro.com](https://duespilot.herositepro.com/) when the hosted worker is running, or use the local setup below.
2. Choose **Explore Demo**. No registration or private provider keys are required for this walkthrough.
3. Explore the synthetic **Horizon Digital** workspace. The demo banner distinguishes sample data from real operations.
4. Select **Run Demo Workflow** to execute a deterministic overdue-invoice recovery path, synthetic buyer request, simulated payment event and next-action update. Compare the invoice balance and activity before and after.
5. Use **Simulate Buyer Reply** for the inbound-reply step, then explore Inbox, Recovery, Workforce, Attendance, Payroll, Cash Flow, Reports and AI Copilot.
6. Try `show pending invoices`, `show today's attendance`, `show pending salaries`, `show open tasks` or `show business summary` in Copilot.
7. **Reset Demo** replaces only your synthetic workspace. **Exit Demo** ends the demo session.

The demo executes application logic against isolated synthetic records. It never contacts real Gmail, WhatsApp, Gemini or Razorpay accounts, never moves money and never grants access to an owner's workspace. It is not evidence of live provider delivery. See [the full walkthrough](docs/DEMO.md).

## How the autonomous agent works

```mermaid
flowchart TD
    O[Observe invoice, due date, buyer reply or scheduled job] --> P{Check workspace policy, consent and eligibility}
    P -->|Blocked or uncertain| H[Record reason and request owner review]
    P -->|Eligible| D{Is intent clear and supported?}
    D -->|Yes| T[Deterministic classification and template]
    D -->|Ambiguous| G[Gemini: bounded context and structured interpretation]
    G --> V[Validate tool, input and authorization]
    T --> V
    V --> A{Policy permits automatic action?}
    A -->|No| H
    A -->|Yes| E[Execute authorized email, document or payment-link action]
    H -->|Owner approves eligible action| E
    E --> R[Record delivery result and observe buyer or provider response]
    R --> F{Verified financial outcome?}
    F -->|Yes| L[Transactionally update ledger and balance]
    F -->|No| C[Record commitment, dispute, claim or retry state]
    L --> N[Recalculate next action and audit trail]
    C --> N
    N --> O
```

The core loop **observes → reasons → acts → verifies → adapts**. It makes decisions within a business policy rather than merely offering chat suggestions. The owner can choose manual review or automatic recovery for eligible actions, with an invoice-level override and pause controls.

For explicit, routine instructions such as a balance request, original invoice resend or payment-link request, deterministic paths avoid unnecessary Gemini calls. Ambiguous messages receive bounded Gemini interpretation and validated tool selection. The model cannot run SQL, shell commands, arbitrary URLs or unapproved tools. Sensitive or uncertain actions remain review-bound.

### Illustrative recovery journey

| Stage      | Agent behavior                                         | Evidence or guard                                                |
| ---------- | ------------------------------------------------------ | ---------------------------------------------------------------- |
| Observe    | Detect an overdue invoice                              | Due date, current verified balance and policy                    |
| Decide     | Choose an eligible reminder or hold                    | Consent, limits, dispute state, pause and recovery mode          |
| Act        | Send an authorized email or WhatsApp message           | Versioned approval and transport result                          |
| Interpret  | Buyer requests a link or promises a date               | Deduplicated thread, deterministic or Gemini classification      |
| Use a tool | Create or reuse an eligible Razorpay link              | Merchant/workspace, invoice, currency and environment binding    |
| Verify     | Receive signed event or retrieve provider status       | Provider identity, signature where applicable and payment checks |
| Adapt      | Update balance, acknowledge or schedule next follow-up | Transactional ledger, idempotency and recorded action            |

A promise or a "paid" message never changes verified balances by itself. Uncertain SMTP submissions are not blindly retried. A full verified settlement stops routine collections. See [Agent design](docs/AGENT_DESIGN.md).

## Complete product capabilities

The following inventory describes core capabilities represented in the existing application and its source documentation. Actual external delivery requires authorized configuration and provider availability.

### 1. Workspace and owner controls

- Owner signup, login, logout and password changes; isolated business data and MySQL-backed sessions.
- Categorized navigation and unified Overview across receivables, tasks, payroll, cash flow, recent activity and exceptions.
- Central settings for recovery policy, provider connections, attendance, workforce automation, owner commands and reports.
- One-click public Demo Mode, separate short-lived session, synthetic workspaces, reset and exit.
- Shared integration diagnostics and explicit connection/error states.

### 2. Invoice ingestion and receivables

- Create and edit invoices manually; issue/due dates, buyer identity, total, opening payment and outstanding balance.
- Drag-and-drop and multi-file PDF, CSV, XLS and XLSX ingestion; sample imports for local testing.
- Preview and correct extracted fields; row-level errors, duplicate detection and confirmation.
- Gemini-assisted document extraction where appropriate; retain original invoice documents and download authorized files.
- Invoice lifecycle, archiving, pause state, overdue age, test/live environment and per-invoice recovery policy.
- JPG/JPEG, PNG and WebP image extraction is reported in the newer local checkout, using the same review pipeline; deployment and browser verification remain pending.

### 3. Autonomous recovery and two-way communication

- Scheduled overdue detection and follow-up tasks, configurable interval, reminder limits, tone and language.
- Manual approvals and policy-controlled automatic execution; workspace and invoice overrides.
- Versioned drafts with current recipient, balance and channel validation; reject stale or unauthorized drafts.
- Gmail SMTP/IMAP connection, mailbox authorization, outgoing reminders, attachments, inbox synchronization, buyer thread matching and deduplication.
- Shared workspace WhatsApp Web linked-device integration for consenting buyers and workers; QR connection, status, attachments and delivery acknowledgements.
- Explicit balance enquiries, document resend, payment-link requests and acknowledgement fast paths.
- Gemini-assisted reply classification for ambiguity; payment promises, claims, disputes, clarification and missed commitments.
- Follow-up scheduling, recovery history, owner review, evidence PDF and escalation records. Evidence supports owner decisions; the system does not initiate legal proceedings.
- AI request records, job retries, provider failure diagnostics and circuit-breaker safeguards.

### 4. Payments and financial integrity

- Razorpay Test/Live Mode configuration; workspace-authorized link creation, reuse, expiration and partial-payment options.
- Authorized payment links embedded in eligible follow-up messages; payment status and receipt views.
- Signed callbacks/webhooks and API polling where configured; validate merchant, mode, invoice and provider identities.
- Verified partial and full payments, manual payment records, references, duplicate and overpayment protection.
- Refund, lost-chargeback and dispute reconciliation; update balances from the ledger, not model assertions.
- Payment acknowledgements and receipt/evidence records; test-mode isolation and explicit invoice environment selection.
- No real funds moved by Demo Mode or test fixtures. Real payments require a correctly authorized Live Mode merchant and separate acceptance testing.

### 5. Workforce and task management

- Worker directory with manual creation, editing, deletion/deactivation and Excel/CSV import; duplicate contact and workspace checks.
- Individual or bulk task assignment, deadlines, status, progress updates, submitted work and owner review.
- Worker attachments and WhatsApp communication for assigned tasks, updates and notifications.
- Immediate and scheduled campaigns; selected or all eligible recipients, consent, pause/resume, retries and delivery states.
- Optional Meta WhatsApp Cloud API adapter and manual handoff; the linked-device WhatsApp Web path remains available.

### 6. Smart attendance and payroll

- Worker check-in/check-out request through the configured channel, short-lived location link and HTTPS attendance page.
- Location permission, configured office coordinates, distance and accuracy checks; registered-sender confirmation and replay/expiry protection.
- Owner-reviewed exceptions, attendance records and export. Location evidence is not biometric proof and cannot guarantee prevention of spoofing.
- Monthly payroll records, exact amounts, partial/full verified owner-attested salary records and payment references.
- No automatic salary deductions or bank payouts; payroll tracks external payment records rather than transferring money.

### 7. Business intelligence and Copilot

- Unified overview with receivables, pending payroll, open tasks, attendance, cash commitments, needs attention and agent activity.
- Cash snapshots, expenses, projected cash inflows/outflows and shortage visibility based on existing records and assumptions.
- Text-based AI Copilot with deterministic English/Hinglish commands and bounded AI reasoning for supported tasks.
- Owner WhatsApp commands restricted to the verified owner number; ordinary workers cannot issue owner-level instructions.
- Business summaries, scheduled reports, PDF generation, report history and activity timeline.
- Estimated time saved is explicitly modeled from automated actions, not fabricated business outcomes.

## Google ecosystem

Google technology is central to the system's interpretation layer and development workflow. MySQL remains the source of truth for operational and financial data.

| Google technology            | Role                                                                                   | Current implementation status                                                       |
| ---------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Google Antigravity           | AI-assisted development, debugging, testing and iteration                              | Development tool used; not a runtime service                                        |
| Gemini API (`@google/genai`) | Bounded reply interpretation, structured tool arguments, Copilot and PDF understanding | Core implementation; live use requires configured model/key                         |
| Gmail                        | Real buyer communication through SMTP/IMAP                                             | Core implementation; authorized mailbox and network access required                 |
| Gemini image understanding   | Invoice photo extraction from JPG, PNG and WebP using review pipeline                  | Implemented; the isolated browser test decodes the photo and verifies manual review |
| Google AI Studio             | Model/prompt experimentation and API-key setup                                         | Developer tooling; only claim specific usage if actually performed                  |
| Firebase Authentication      | Google sign-in with MySQL identity mapping and existing sessions                       | Implemented; Firebase project and Admin SDK configuration required                  |
| Google Sheets API            | Invoice/worker import and report export                                                | Implemented; OAuth consent and Sheets API configuration required                    |
| Google Drive API             | Authorized document import and report storage                                          | Implemented; OAuth consent and Drive API configuration required                     |
| Google Calendar API          | Per-record payment commitments, task deadlines and follow-ups                          | Implemented; automatic synchronization is deferred                                  |
| Gemini Audio                 | Hindi/English/Hinglish speech-to-text Copilot                                          | Implemented; microphone permission and Gemini configuration required                |
| Google Maps                  | Optional attendance and geofence visualization                                         | Implemented; restricted Maps key configuration required                             |
| Google Docs API              | Editable business and recovery reports                                                 | Implemented; OAuth consent and Docs API configuration required                      |
| Firebase Cloud Messaging     | Optional business-event notifications                                                  | Deferred; no registration or delivery control is claimed                            |
| Gmail REST API               | Optional per-workspace OAuth mail adapter                                              | Deferred; existing SMTP/IMAP remains supported                                      |

**Integration design:** Google sign-in is separate from Workspace authorization. Workspace actions require explicit OAuth consent, least-privilege scopes, workspace-scoped resource access and protected server-side token storage. MySQL remains the business source of truth. No Firestore migration is required. Live use still requires owner credentials and provider verification. No Google Cloud hosting, ADK, Genkit or Vertex AI usage is claimed.

## Architecture and technology

```mermaid
flowchart LR
    Owner[Business owner] --> UI[React / Vite frontend]
    Buyer[Buyer email or WhatsApp] --> Inbox[Inbound processing]
    Worker[Worker phone] --> Attendance[Attendance API / HTTPS]
    UI --> API[Express API: auth, CSRF, validation]
    Inbox --> Policy[Recovery policy and scheduler]
    API --> Policy
    API --> Ops[Workforce and business operations]
    Attendance --> Ops
    Policy --> Agent[Hybrid agent / validated tools]
    Agent --> Gemini[Google Gemini API]
    Agent --> Mail[Gmail SMTP / IMAP]
    Agent --> WA[WhatsApp Web]
    Agent --> RZ[Razorpay]
    RZ --> Reconcile[Verified payment reconciliation]
    API --> DB[(MySQL / MariaDB)]
    Agent --> DB
    Reconcile --> DB
    Ops --> DB
```

| Layer         | Technology                                                         |
| ------------- | ------------------------------------------------------------------ |
| Frontend      | React, JSX, Vite, normal CSS, React Router, Lucide icons           |
| API and jobs  | Node.js, Express, node-cron                                        |
| Persistence   | MySQL, mysql2, relational constraints and transactions             |
| AI            | Google Gemini SDK, strict structured inputs, bounded tool dispatch |
| Communication | Nodemailer, ImapFlow, mailparser, whatsapp-web.js / Puppeteer      |
| Payments      | Razorpay API and signed provider-event verification                |
| Documents     | PDF parsing, PDFKit, SheetJS, CSV parser                           |
| Security      | Zod, bcrypt, express-session, Helmet, rate limiting                |
| Engineering   | Node test runner, Supertest, Playwright, axe, ESLint, Prettier     |

### Repository map

| Location                                                       | Responsibility                                                               |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `frontend/src/`                                                | Public pages, application shell, invoice, operations and settings interfaces |
| `backend/server.js`, `backend/auth.js`                         | API setup, secure sessions, origins and authorization                        |
| `backend/db.js`, `backend/schema.sql`                          | Database configuration, core persistence and ledger-related schema           |
| `backend/agent.js`, `backend/policy.js`, `backend/ai.js`       | Recovery decisions, safety policy and AI provider integration                |
| `backend/ingest.js`, `backend/routes.js`                       | File ingestion and business API routes                                       |
| `backend/mail.js`, `backend/razorpay.js`, `backend/ledger.js`  | Delivery and verified financial operations                                   |
| `backend/workforce/`, `backend/operations.js`                  | Workers, tasks, attendance, payroll, messaging and business operations       |
| `backend/attendanceGateway.js`, `backend/attendanceRuntime.js` | Restricted public local attendance transport and readiness                   |
| `backend/demo.js`                                              | Synthetic evaluator sessions and isolation                                   |
| `scripts/`, `tests/`, `docs/`                                  | Startup, diagnostics, regression suites and engineering evidence             |

## Security, reliability and accessibility

### Security and privacy by design

- Authentication uses bcrypt password hashing, server-side sessions, session regeneration, HttpOnly cookies, production HTTPS and CSRF/origin validation.
- Workspace identity is derived from the session; parameterized SQL and ownership checks prevent cross-tenant record selection.
- External email, WhatsApp messages, file contents, model output and worker location readings are untrusted. Zod validation and narrowly authorized tools constrain agent actions.
- Payment processing verifies provider evidence, binds account/mode/link/identity, uses exact paise calculations, transactions and uniqueness checks. A buyer claim is never sufficient to credit money.
- Upload size/count, file and archive-processing limits, formula-injection safeguards and scoped document access reduce untrusted-input risks.
- Credentials, WhatsApp session profiles and database backups stay outside Git. Demo mode is isolated server-side with short-lived sessions and no access to live providers.

### Efficiency and reliability

- Deterministic paths for clear instructions use zero Gemini calls in tested fixtures; ambiguous cases use bounded model reasoning.
- AI request budgets, concurrency limits, retry queues and transient/permanent failure handling reduce repeated work and runaway requests.
- Deduplication, idempotency keys, bounded advisory locks and versioned approvals prevent repeated actions; uncertain deliveries require review.
- Persisted scheduled work and financial state survive a controlled restart. A live deployment still needs a reliable process supervisor, backups and persistent browser profiles.

### Accessibility and responsive experience

- Shared forms, labeled controls, semantic layouts, visible states and mobile workflows are part of the existing design.
- A fresh built-app Playwright check of the landing/signup UI found zero axe violations or incomplete checks, no page errors, and no overflow at nine widths from 320 to 1920 px; the mobile navigation and signup link worked. Protected application routes, dialogs, browser zoom and assistive-technology review remain pending because their QA database was unavailable.

- The next release must verify keyboard access, responsive reflow, focus behavior, contrast and actual interactions at mobile, tablet and desktop widths. Automated axe results alone are not accessibility certification.

See [SECURITY.md](SECURITY.md), [agent design](docs/AGENT_DESIGN.md) and [requirements](docs/REQUIREMENTS.md).

## Verification evidence

The protected release is commit `c8c52b704110a4c45a1b4e3398c4ab698bebf9f7` (`v1.1.0-stable`). Its [quality workflow](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48376583635) passed 115 combined tests. The local sprint covers scheduler shutdown, interrupted recovery, bounded attendance health checks and payment rollback.

See [testing](docs/TESTING.md) for the exact commands, coverage and local candidate results. See [evaluation evidence](docs/EVALUATION_EVIDENCE.md) for the six evaluation criteria and evidence limits.

## Run locally

Requirements: Node.js 24.12.0 or newer (CI uses 24.15.0), MySQL 8 or verified compatible MariaDB, npm and a dedicated local database. Run from the repository root.

```powershell
npm ci
if (-not (Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
```

Only copy the environment example if an actual `.env` does not already exist. Configure `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` and a new random `SESSION_SECRET` of at least 32 characters in the private file. For a provider-free smoke check keep live email/payment disabled and optional provider credentials unconfigured. Do not reuse live provider credentials in automated tests.

```powershell
npm run db:init
npm run dev:local
```

Open `http://127.0.0.1:5173/`. Choose Explore Demo for a provider-free synthetic evaluation. The full `npm run dev` launcher may start the local restricted attendance gateway and a temporary Cloudflare tunnel; this is not the production start command.

For production assets:

```powershell
npm run build
npm start
```

Use a suitable development configuration for local HTTP and secure HTTPS cookies for hosted production. See [deployment instructions](DEPLOYMENT.md) and [environment example](backend/.env.example).

### Reproduce the engineering checks

```powershell
npm test
$env:DB_NAME='duespilot_final_qa'
$env:DB_HOST='127.0.0.1'
npm run db:qa
npm run test:integration
npm run test:coverage
npm run build
npm run test:browser
npm run test:accessibility
npm run lint:all
npm run format:check
npm audit
npm audit --omit=dev
git diff --check
Remove-Item Env:DB_NAME -ErrorAction SilentlyContinue
```

Use a local isolated schema ending in `_qa` or `_test`. Never run the QA harness against a live business database. Provider fixtures establish controlled behavior, not actual email delivery, payment settlement, location truth or external API availability.

## Deployment and operational limits

The single-server design serves `frontend/dist` through Express alongside the APIs. A hosted deployment needs persistent runtime, private database connectivity, HTTPS, a securely configured reverse proxy, authorized provider credentials and a single active scheduler.

The application supports optional `DB_SOCKET_PATH` for MariaDB Unix sockets, restricted `TRUST_PROXY`, hosted attendance readiness and missing-build diagnostics. Preserve TCP defaults for Windows and use environment-specific configuration in hosting. Do not copy production secrets into local QA. Check `/health/live`, `/health/ready` and, on the updated release, `/health/attendance`. Use `npm start`, not `npm run dev`, for the hosted worker.

Known release limits:

- The observed MilesWeb automatic worker issue has not been resolved; a manually started instance is not proof of reliable unattended service. The current URL is not guaranteed available.
- WhatsApp Web is an unofficial linked-device integration, dependent on Chromium, provider behavior and hosting resource limits. Gmail and Razorpay require authorized configuration and network access.
- Actual attendance confirmation requires a public HTTPS link and the registered sender; browser GPS is not proof of physical presence.
- Payroll records do not disburse funds; predictions and cash projections are estimates.
- New Google integrations require verified implementation, credentials and consent before live use. The latest local image and hosting changes have not been fully browser/integration tested.
- The event handbook names Cloud Run, Vercel and Netlify as approved deployment targets. Confirm organizer approval for MilesWeb and any pre-event prototype reuse before submitting. Do not misrepresent when work was completed.

## Evaluation traceability

| PromptWars criterion        | Demonstrable implementation and evidence                                                                                                                  |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code Quality                | Modular service separation, React components, validated domain operations, API and schema documentation; see [architecture](docs/ARCHITECTURE.md)         |
| Security                    | Server-scoped authorization, CSRF, signatures, ledger invariants, untrusted model boundaries and demo isolation; see [security](SECURITY.md)              |
| Efficiency                  | Deterministic zero-model-call fixtures, cached/retried work, idempotency, bounded operations; see [agent design](docs/AGENT_DESIGN.md)                    |
| Testing                     | Reproducible offline, integration, browser, accessibility and coverage commands; see [testing](docs/TESTING.md)                                           |
| Accessibility               | Landing/signup axe check and nine viewport widths passed; protected routes and assistive-technology review remain pending                                 |
| Problem Statement Alignment | Persistent observe–reason–act–verify–adapt recovery loop, authorized external tools, exception handling and owner controls; try [Demo Mode](docs/DEMO.md) |

## Engineering documentation

[Requirements](docs/REQUIREMENTS.md) · [Architecture](docs/ARCHITECTURE.md) · [Agent design](docs/AGENT_DESIGN.md) · [Database](docs/DATABASE.md) · [API reference](docs/API_REFERENCE.md) · [Testing](docs/TESTING.md) · [Demo](docs/DEMO.md) · [Traceability](docs/TRACEABILITY.md) · [Deployment](DEPLOYMENT.md) · [Security](SECURITY.md)

## Author and project

**Sumit Kumar** — DuesPilot AI · PromptWars × Rungta University.

[GitHub repository](https://github.com/sumit1004/Duespilot-Prompt-War) · [Hosted prototype](https://duespilot.herositepro.com/)

No license is currently declared in the reviewed repository. Do not assume an open-source license unless the author explicitly adds one.
