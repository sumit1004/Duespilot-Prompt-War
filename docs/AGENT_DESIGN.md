# Agent design

The agent observes overdue invoices, buyer mail and WhatsApp events, constructs context from the authenticated business and invoice, chooses a deterministic path when the instruction is explicit, and asks Gemini to interpret ambiguous content. Supported tools are registered in `backend/agent.js` and `backend/operations.js` with Zod validation and business ownership checks.

The strongest autonomous loop is receivables recovery. An invoice becomes overdue, policy checks consent, pause state and eligibility, a reminder draft is created, the owner or configured policy approves delivery, a buyer reply is deduplicated and classified, and a verified payment or commitment changes the next action. Claims, disputes, ambiguous identity and provider uncertainty escalate for owner review.

Gemini receives bounded context and a strict structured response schema. It cannot execute SQL, shell commands or arbitrary network requests. Deterministic balance, invoice resend, payment-link and acknowledgement paths avoid a model call. Agent runs, concise tool arguments and outcomes are persisted in `agent_runs` and `agent_actions`. Sensitive reasoning and credentials are not logged.

The agent adapts through persisted invoice state, follow-up tasks, commitments, disputes, provider reconciliation, retry queues and circuit-breaker fields. Test fixtures cover prompt-injection attempts, cross-workspace selectors, unknown tools, duplicate events and payment safeguards.

## Recovery lifecycle evidence

- `backend/jobs.js` selects due reminders and commitments under a workspace lock. A QA fixture runs that scheduler twice and checks persisted states for overdue, future, paused, disputed and settled invoices. It also checks that a missed promise creates exactly one owner review task.
- `backend/agent.js` and `backend/policy.js` select a deterministic or Gemini-assisted action and enforce manual or automatic approval. The autopilot suite counts model calls on deterministic paths and covers rate limits and provider failure.
- `backend/razorpay.js` and `backend/ledger.js` verify payment identity and apply exact paise amounts in transactions. The payment suite covers duplicate events, partial and full settlement, refunds and forged or unrelated captures. An unverified claim leaves the balance unchanged.
- Playwright runs the demo recovery workflow in a separate synthetic workspace and verifies ledger-visible effects, session restoration and isolation. See [Demo](DEMO.md) for the walkthrough and [Testing](TESTING.md) for the evidence boundary.
