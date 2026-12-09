# DuesPilot AI

**Less chasing. More doing.** An autonomous receivables and workforce operations agent for small businesses.

[Try the application](https://duespilot.herositepro.com/) · [Interactive demo guide](docs/DEMO.md) · [Agent architecture](docs/AGENT_DESIGN.md) · [Security](SECURITY.md) · [Testing](docs/TESTING.md)

**PromptWars × Rungta University | Challenge 1: Autonomous Systems — Build an AI Agent That Gets Things Done**

> DuesPilot turns an overdue invoice into a controlled, auditable recovery workflow: observe the debt, decide the next action, communicate with the buyer, verify payment and adapt. It also connects cash commitments to the everyday work of running a small business.

The prototype uses Google Gemini for bounded reasoning, Google Antigravity for AI-assisted engineering, Gmail for buyer communication, and a MySQL-backed execution layer for persistent business state. The public demo uses synthetic records and simulated provider events, not real customer data or money.

<<<<<<< Updated upstream
**Release status:** Core workflows have passed isolated regression tests and a hosted login was manually exercised. The MilesWeb automatic-worker startup issue remains unresolved; public availability depends on the running backend. The latest local changes and additional Google integrations require their own release verification before deployment. See [Verification evidence](#verification-evidence) and [Google ecosystem](#google-ecosystem).
=======
**Release status:** Core workflows have prior isolated regression evidence and a hosted login was previously exercised. The MilesWeb automatic-worker startup issue remains unresolved; public availability depends on the running backend. The latest local changes require release verification before deployment. See [current verification evidence](docs/EVALUATION_EVIDENCE.md) and [Google ecosystem](#google-ecosystem).
>>>>>>> Stashed changes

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

<<<<<<< Updated upstream
| Public evidence | Scale | Source |
| --- | ---: | --- |
| MSME and informal micro-enterprise registrations on Udyam/Udyam Assist | 10.32 crore | [Ministry of MSME dashboard](https://dashboard.msme.gov.in/), snapshot dated 8 December 2026 |
| Estimated funds locked in delayed MSME payments | ₹8.1 lakh crore | Economic Survey 2025–26 estimate, reported in [PIB parliamentary committee release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3) |
| MSME Samadhaan applications in the cited 2026 report | 2,56,892 | [PIB parliamentary committee release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3) |
| Amount involved in those applications | ₹55,244.31 crore | Same report |
=======
| Public evidence                                                        |            Scale | Source                                                                                                                                                      |
| ---------------------------------------------------------------------- | ---------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MSME and informal micro-enterprise registrations on Udyam/Udyam Assist |      10.32 crore | [Ministry of MSME dashboard](https://dashboard.msme.gov.in/), snapshot dated 8 December 2026                                                                |
| Estimated funds locked in delayed MSME payments                        |  ₹8.1 lakh crore | Economic Survey 2025–26 estimate, reported in [PIB parliamentary committee release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3) |
| MSME Samadhaan applications in the cited 2026 report                   |         2,56,892 | [PIB parliamentary committee release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238242&lang=1&reg=3)                                               |
| Amount involved in those applications                                  | ₹55,244.31 crore | Same report                                                                                                                                                 |
>>>>>>> Stashed changes

These figures establish problem scale, not DuesPilot's addressable software revenue, customer count, or recovery performance. Registrations include informal enterprises and do not imply all businesses need or can pay for this product. Application claims are not necessarily verified or collectible debts.

**Initial users:** Indian B2B service agencies, freelancers with recurring clients, small suppliers, contractors, wholesalers and small manufacturers that issue credit invoices and manage a small workforce. The buyer uses ordinary email or WhatsApp and an authorized payment link rather than needing to learn a new ERP.

**Beachhead hypothesis:** Start with owner-led businesses already managing invoices in spreadsheets and coordinating work through email or WhatsApp. Validate willingness to pay, collection effort and integration requirements in owner interviews and consent-based pilots before expanding.

**Business-model hypothesis:** A subscription per workspace, with usage tiers for invoices, automation and workers. An illustrative bottom-up scenario of 10,000 paying workspaces at ₹999/month would yield approximately ₹11.99 crore annual recurring revenue. This is arithmetic for a hypothetical scenario, not measured TAM, traction, pricing validation or a forecast. Actual serviceable market size requires customer research and segment-specific adoption data.

## The solution and market gap

DuesPilot focuses on the execution gap between records, conversations and outcomes. It is not intended to replace statutory accounting, a bank, a payroll disbursement system or a legal recovery service.

<<<<<<< Updated upstream
| Workflow pattern | Remaining work for the owner | DuesPilot approach |
| --- | --- | --- |
| Spreadsheet or invoice register | Find overdue items, follow up and reconcile manually | Scheduled eligibility checks and persistent recovery state |
| Messaging and AI drafting tools | Copy, send, track and decide the next step | Policy-gated delivery and inbound reply interpretation |
| Payment-link tools | Match the payment to the correct invoice and handle exceptions | Provider-linked reconciliation and a transactional ledger |
| Separate workforce and cash tools | Reconcile tasks, attendance and payroll with incoming cash | Unified owner workspace with cash commitments and reports |
=======
| Workflow pattern                  | Remaining work for the owner                                   | DuesPilot approach                                         |
| --------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------- |
| Spreadsheet or invoice register   | Find overdue items, follow up and reconcile manually           | Scheduled eligibility checks and persistent recovery state |
| Messaging and AI drafting tools   | Copy, send, track and decide the next step                     | Policy-gated delivery and inbound reply interpretation     |
| Payment-link tools                | Match the payment to the correct invoice and handle exceptions | Provider-linked reconciliation and a transactional ledger  |
| Separate workforce and cash tools | Reconcile tasks, attendance and payroll with incoming cash     | Unified owner workspace with cash commitments and reports  |
>>>>>>> Stashed changes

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

<<<<<<< Updated upstream
| Stage | Agent behavior | Evidence or guard |
| --- | --- | --- |
| Observe | Detect an overdue invoice | Due date, current verified balance and policy |
| Decide | Choose an eligible reminder or hold | Consent, limits, dispute state, pause and recovery mode |
| Act | Send an authorized email or WhatsApp message | Versioned approval and transport result |
| Interpret | Buyer requests a link or promises a date | Deduplicated thread, deterministic or Gemini classification |
| Use a tool | Create or reuse an eligible Razorpay link | Merchant/workspace, invoice, currency and environment binding |
| Verify | Receive signed event or retrieve provider status | Provider identity, signature where applicable and payment checks |
| Adapt | Update balance, acknowledge or schedule next follow-up | Transactional ledger, idempotency and recorded action |
=======
| Stage      | Agent behavior                                         | Evidence or guard                                                |
| ---------- | ------------------------------------------------------ | ---------------------------------------------------------------- |
| Observe    | Detect an overdue invoice                              | Due date, current verified balance and policy                    |
| Decide     | Choose an eligible reminder or hold                    | Consent, limits, dispute state, pause and recovery mode          |
| Act        | Send an authorized email or WhatsApp message           | Versioned approval and transport result                          |
| Interpret  | Buyer requests a link or promises a date               | Deduplicated thread, deterministic or Gemini classification      |
| Use a tool | Create or reuse an eligible Razorpay link              | Merchant/workspace, invoice, currency and environment binding    |
| Verify     | Receive signed event or retrieve provider status       | Provider identity, signature where applicable and payment checks |
| Adapt      | Update balance, acknowledge or schedule next follow-up | Transactional ledger, idempotency and recorded action            |
>>>>>>> Stashed changes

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

<<<<<<< Updated upstream
| Google technology | Role | Status at documentation snapshot |
| --- | --- | --- |
| Google Antigravity | AI-assisted development, debugging, testing and iteration | Development tool used; not a runtime service |
| Gemini API (`@google/genai`) | Bounded reply interpretation, structured tool arguments, Copilot and PDF understanding | Core implementation; live use requires configured model/key |
| Gmail | Real buyer communication through SMTP/IMAP | Core implementation; authorized mailbox and network access required |
| Gemini image understanding | Invoice photo extraction from JPG, PNG and WebP using review pipeline | Reported implemented in newer local checkout; release/UI verification pending |
| Google AI Studio | Model/prompt experimentation and API-key setup | Developer tooling; only claim specific usage if actually performed |
| Firebase Authentication | Google sign-in with MySQL identity mapping and existing sessions | Planned / implementation in progress; not claimed as shipped |
| Google Sheets API | Invoice/worker import and report export | Planned / implementation in progress |
| Google Drive API | Authorized document import and report storage | Planned / implementation in progress |
| Google Calendar API | Payment commitments, task deadlines and follow-ups | Planned / implementation in progress |
| Gemini Audio | Hindi/English/Hinglish speech-to-text Copilot | Planned / implementation in progress |
| Google Maps | Optional attendance and geofence visualization | Planned / implementation in progress |
| Google Docs API | Editable business and recovery reports | Planned / implementation in progress |
| Firebase Cloud Messaging | Optional business-event notifications | Planned / implementation in progress |
| Gmail REST API | Optional per-workspace OAuth mail adapter | Planned; SMTP/IMAP remains the existing transport |
=======
| Google technology            | Role                                                                                   | Status at documentation snapshot                                              |
| ---------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Google Antigravity           | AI-assisted development, debugging, testing and iteration                              | Development tool used; not a runtime service                                  |
| Gemini API (`@google/genai`) | Bounded reply interpretation, structured tool arguments, Copilot and PDF understanding | Core implementation; live use requires configured model/key                   |
| Gmail                        | Real buyer communication through SMTP/IMAP                                             | Core implementation; authorized mailbox and network access required           |
| Gemini image understanding   | Invoice photo extraction from JPG, PNG and WebP using review pipeline                  | Reported implemented in newer local checkout; release/UI verification pending |
| Google AI Studio             | Model/prompt experimentation and API-key setup                                         | Developer tooling; only claim specific usage if actually performed            |
| Firebase Authentication      | Google sign-in with MySQL identity mapping and existing sessions                       | Planned / implementation in progress; not claimed as shipped                  |
| Google Sheets API            | Invoice/worker import and report export                                                | Planned / implementation in progress                                          |
| Google Drive API             | Authorized document import and report storage                                          | Planned / implementation in progress                                          |
| Google Calendar API          | Payment commitments, task deadlines and follow-ups                                     | Planned / implementation in progress                                          |
| Gemini Audio                 | Hindi/English/Hinglish speech-to-text Copilot                                          | Planned / implementation in progress                                          |
| Google Maps                  | Optional attendance and geofence visualization                                         | Planned / implementation in progress                                          |
| Google Docs API              | Editable business and recovery reports                                                 | Planned / implementation in progress                                          |
| Firebase Cloud Messaging     | Optional business-event notifications                                                  | Planned / implementation in progress                                          |
| Gmail REST API               | Optional per-workspace OAuth mail adapter                                              | Planned; SMTP/IMAP remains the existing transport                             |
>>>>>>> Stashed changes

**Integration design:** Google sign-in is not permission to read someone's Drive, Sheets, Calendar or Gmail. Future Workspace integrations require explicit OAuth consent, least-privilege scopes, workspace-scoped resource access and protected server-side token storage. No Firestore migration is required. Update this status table only after the corresponding code, UI and test evidence exist on the submitted revision. No Google Cloud hosting, ADK, Genkit or Vertex AI usage is claimed.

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

<<<<<<< Updated upstream
| Layer | Technology |
| --- | --- |
| Frontend | React, JSX, Vite, normal CSS, React Router, Lucide icons |
| API and jobs | Node.js, Express, node-cron |
| Persistence | MySQL, mysql2, relational constraints and transactions |
| AI | Google Gemini SDK, strict structured inputs, bounded tool dispatch |
| Communication | Nodemailer, ImapFlow, mailparser, whatsapp-web.js / Puppeteer |
| Payments | Razorpay API and signed provider-event verification |
| Documents | PDF parsing, PDFKit, SheetJS, CSV parser |
| Security | Zod, bcrypt, express-session, Helmet, rate limiting |
| Engineering | Node test runner, Supertest, Playwright, axe, ESLint, Prettier |

### Repository map

| Location | Responsibility |
| --- | --- |
| `frontend/src/` | Public pages, application shell, invoice, operations and settings interfaces |
| `backend/server.js`, `backend/auth.js` | API setup, secure sessions, origins and authorization |
| `backend/db.js`, `backend/schema.sql` | Database configuration, core persistence and ledger-related schema |
| `backend/agent.js`, `backend/policy.js`, `backend/ai.js` | Recovery decisions, safety policy and AI provider integration |
| `backend/ingest.js`, `backend/routes.js` | File ingestion and business API routes |
| `backend/mail.js`, `backend/razorpay.js`, `backend/ledger.js` | Delivery and verified financial operations |
| `backend/workforce/`, `backend/operations.js` | Workers, tasks, attendance, payroll, messaging and business operations |
| `backend/attendanceGateway.js`, `backend/attendanceRuntime.js` | Restricted public local attendance transport and readiness |
| `backend/demo.js` | Synthetic evaluator sessions and isolation |
| `scripts/`, `tests/`, `docs/` | Startup, diagnostics, regression suites and engineering evidence |
=======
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
>>>>>>> Stashed changes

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
<<<<<<< Updated upstream
- Prior browser regression included mobile Workforce and mobile layout interactions, and prior axe runs reported zero confirmed violations in exercised pages. Manual contrast/semantic review findings have existed; a full current responsive/accessibility sweep remains pending.
=======
- A fresh built-app Playwright check of the landing/signup UI found zero axe violations or incomplete checks, no page errors, and no overflow at nine widths from 320 to 1920 px; the mobile navigation and signup link worked. Protected application routes, dialogs, browser zoom and assistive-technology review remain pending because their QA database was unavailable.
>>>>>>> Stashed changes
- The next release must verify keyboard access, responsive reflow, focus behavior, contrast and actual interactions at mobile, tablet and desktop widths. Automated axe results alone are not accessibility certification.

See [SECURITY.md](SECURITY.md), [agent design](docs/AGENT_DESIGN.md) and [requirements](docs/REQUIREMENTS.md).

## Verification evidence

<<<<<<< Updated upstream
**Do not interpret these separate runs as a single fresh release result.** The following are documented historical or owner-reported results from 9 December 2026. Rerun against the exact final checkout/commit before submission.

| Check | Recorded result | Evidence boundary |
| --- | --- | --- |
| Focused mail protocol suite | 7/7 passed | Owner PowerShell run; recipient allowlist, stale draft, mailbox states, IMAP deduplication, uncertain SMTP |
| Full MySQL integration suite | 52/52 passed | Owner run in `duespilot_final_qa`; fixture and isolated database evidence |
| Offline unit suite | 47/47 passed on prior baseline | Newer local implementation reported 51/51, while its progress document says 50/50; refresh count before release |
| Browser regression | Passed on prior baseline | Import/edit, workforce, campaign, payroll, assistant, mobile, landing, signup, invoice, partial payment, downloads, settings, Razorpay UI and upload |
| Backend coverage | 78.59% lines; 69.99% branches; 78.30% functions | Historical 91-test report in repository documentation; not updated coverage for the newer checkout |
| Accessibility | Prior zero confirmed axe violations; manual reviews outstanding | Historical exercised pages only, not a full WCAG audit |
| Lint / production build / format / diff | Passed in reported newer local implementation | Fresh final run needed after remaining changes |
| Dependency audit | Historical zero vulnerabilities (full and production-only npm audits) | New dependencies require a fresh audit |
| Live integrations | Owner previously reported an authorized email/reply and Razorpay Test Mode journey | Not real-money settlement or evidence of the latest build |
| Hosted deployment | Manual production startup and login observed by owner | Automatic MilesWeb worker startup unresolved; verify public URL before submission |

Regression scenarios include cross-workspace tool selection, arbitrary model-text rejection in automatic mode, forged payment signatures, duplicate captures, partial/full payment and refund handling, upload isolation, attendance token checks, scheduled jobs, WhatsApp lifecycle, stale approvals, and isolated demo entry/reset/exit. See [testing](docs/TESTING.md) and [traceability](docs/TRACEABILITY.md).

=======
**Current local verification, 9 December 2026.** These results apply to the current uncommitted checkout. They are not a GitHub Actions result, hosted release, or full end-to-end verification.

| Check                                                        | Current result                                                                                         | Evidence boundary                                                                                                     |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Offline unit suite                                           | 54 passed, 0 failed                                                                                    | Fresh `npm test`; providers disabled by `tests/offline.js`.                                                           |
| Backend coverage                                             | 23.89% lines, 63.78% branches, 29.98% functions                                                        | Fresh offline-only coverage run. Do not compare to historical DB-backed coverage as if the workloads were equivalent. |
| Application-wide lint                                        | Passed, zero warnings                                                                                  | Fresh `npm run lint:all`.                                                                                             |
| Formatting                                                   | Passed                                                                                                 | Fresh `npm run format:check`, now includes root Markdown, docs and CI YAML.                                           |
| Production build                                             | Passed                                                                                                 | Vite transformed 2,239 modules; largest minified chunk is 512.57 kB and triggers a size warning.                      |
| Benchmark                                                    | Helpers: median 0.1962 ms / p95 3.7069 ms; health endpoint: median 0.7597 ms / p95 2.2915 ms; 0 errors | 100,000 helper iterations and 100 loopback requests on the local Windows runtime; microbenchmark only.                |
| MySQL integration, browser and protected-route accessibility | Blocked                                                                                                | QA database `127.0.0.1:3306` timed out; no owner database was changed.                                                |
| Dependency audits                                            | Blocked                                                                                                | npm registry DNS failed; no current vulnerability count is claimed.                                                   |
| GitHub Actions                                               | Pending                                                                                                | Workflow improvements are local and have not been pushed.                                                             |
| Live services and deployment                                 | Not verified in this run                                                                               | Credentials and owner-authorized hosting access were not used.                                                        |

Regression scenarios include cross-workspace tool selection, arbitrary model-text rejection in automatic mode, forged payment signatures, duplicate captures, partial/full payment and refund handling, upload isolation, attendance token checks, scheduled jobs, WhatsApp lifecycle, stale approvals, and isolated demo entry/reset/exit. See [testing](docs/TESTING.md) and [traceability](docs/TRACEABILITY.md).

See [PromptWars evaluation evidence](docs/EVALUATION_EVIDENCE.md) for the six-parameter evidence matrix, measured limits, and current feature status.

>>>>>>> Stashed changes
## Run locally

Requirements: Node.js 22.13+ (a compatible supported LTS version is recommended), MySQL 8 or verified compatible MariaDB, npm and a dedicated local database. Run from the repository root.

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

The newer local checkout reports optional `DB_SOCKET_PATH` for MariaDB Unix sockets, restricted `TRUST_PROXY`, hosted attendance readiness and missing-build diagnostics. Preserve TCP defaults for Windows and use environment-specific configuration in hosting. Do not copy production secrets into local QA. Check `/health/live`, `/health/ready` and, on the updated release, `/health/attendance`. Use `npm start`, not `npm run dev`, for the hosted worker.

Known release limits:

- The observed MilesWeb automatic worker issue has not been resolved; a manually started instance is not proof of reliable unattended service. The current URL is not guaranteed available.
- WhatsApp Web is an unofficial linked-device integration, dependent on Chromium, provider behavior and hosting resource limits. Gmail and Razorpay require authorized configuration and network access.
- Actual attendance confirmation requires a public HTTPS link and the registered sender; browser GPS is not proof of physical presence.
- Payroll records do not disburse funds; predictions and cash projections are estimates.
- New Google integrations require verified implementation, credentials and consent before live use. The latest local image and hosting changes have not been fully browser/integration tested.
- The event handbook names Cloud Run, Vercel and Netlify as approved deployment targets. Confirm organizer approval for MilesWeb and any pre-event prototype reuse before submitting. Do not misrepresent when work was completed.

## Evaluation traceability

<<<<<<< Updated upstream
| PromptWars criterion | Demonstrable implementation and evidence |
| --- | --- |
| Code Quality | Modular service separation, React components, validated domain operations, API and schema documentation; see [architecture](docs/ARCHITECTURE.md) |
| Security | Server-scoped authorization, CSRF, signatures, ledger invariants, untrusted model boundaries and demo isolation; see [security](SECURITY.md) |
| Efficiency | Deterministic zero-model-call fixtures, cached/retried work, idempotency, bounded operations; see [agent design](docs/AGENT_DESIGN.md) |
| Testing | Reproducible offline, integration, browser, accessibility and coverage commands; see [testing](docs/TESTING.md) |
| Accessibility | Existing mobile regression and axe evidence, with manual review and updated viewport validation still required |
=======
| PromptWars criterion        | Demonstrable implementation and evidence                                                                                                                  |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code Quality                | Modular service separation, React components, validated domain operations, API and schema documentation; see [architecture](docs/ARCHITECTURE.md)         |
| Security                    | Server-scoped authorization, CSRF, signatures, ledger invariants, untrusted model boundaries and demo isolation; see [security](SECURITY.md)              |
| Efficiency                  | Deterministic zero-model-call fixtures, cached/retried work, idempotency, bounded operations; see [agent design](docs/AGENT_DESIGN.md)                    |
| Testing                     | Reproducible offline, integration, browser, accessibility and coverage commands; see [testing](docs/TESTING.md)                                           |
| Accessibility               | Existing mobile regression and axe evidence, with manual review and updated viewport validation still required                                            |
>>>>>>> Stashed changes
| Problem Statement Alignment | Persistent observe–reason–act–verify–adapt recovery loop, authorized external tools, exception handling and owner controls; try [Demo Mode](docs/DEMO.md) |

## Engineering documentation

[Requirements](docs/REQUIREMENTS.md) · [Architecture](docs/ARCHITECTURE.md) · [Agent design](docs/AGENT_DESIGN.md) · [Database](docs/DATABASE.md) · [API reference](docs/API_REFERENCE.md) · [Testing](docs/TESTING.md) · [Demo](docs/DEMO.md) · [Traceability](docs/TRACEABILITY.md) · [Deployment](DEPLOYMENT.md) · [Security](SECURITY.md)

## Author and project

**Sumit Kumar** — DuesPilot AI · PromptWars × Rungta University.

[GitHub repository](https://github.com/sumit1004/Duespilot-Prompt-War) · [Hosted prototype](https://duespilot.herositepro.com/)

No license is currently declared in the reviewed repository. Do not assume an open-source license unless the author explicitly adds one.
