# Testing and verification evidence

## Latest verified application source

- **Commit:** `7fcde3918a9784467b101486b4a2b974ae65d582`
- **GitHub Actions:** [workflow #24](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327), completed successfully.
- **MySQL 8.4 checks job:** [job 148682338582](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327/job/148682338582).
- **MariaDB 11.4 compatibility job:** [job 148682337906](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48409908327/job/148682337906).

Both jobs completed. Evidence below is tied to this workflow and commit. Demo provider effects are simulated; CI does not establish live Google, Gmail, Gemini, Razorpay or WhatsApp connectivity.

## Workflow #24 results

| Check                                   |                                                       Result |
| --------------------------------------- | -----------------------------------------------------------: |
| Offline unit tests                      |                               67 passed, 0 failed, 0 skipped |
| MySQL integration tests                 |                               61 passed, 0 failed, 0 skipped |
| Combined MySQL test and coverage suite  |                              128 passed, 0 failed, 0 skipped |
| Backend line coverage                   |                                          81.62% (floor: 80%) |
| Backend branch coverage                 |                                          72.20% (floor: 71%) |
| Backend function coverage               |                                          80.73% (floor: 79%) |
| MariaDB 11.4 integration tests          |                               61 passed, 0 failed, 0 skipped |
| Browser regression                      |                                                       Passed |
| Accessibility and responsive regression |            27 states; 0 axe violations; 0 axe review notices |
| Application-wide lint                   |                                    Passed with zero warnings |
| Documentation integrity and formatting  |                                                       Passed |
| Full and production-only `npm audit`    |                           0 vulnerabilities reported by each |
| Production build                        |                                                       Passed |
| Frontend secret-marker scan             |                                                       Passed |
| Gitleaks                                | No leaks detected; latest run log reports one commit scanned |
| Deterministic benchmark                 |                                                     0 errors |

The MariaDB run repeats the same 61 integration cases against MariaDB and is not added to the 128-test MySQL combined total. The latest Gitleaks result is not described as a full-history scan. `SECURITY.md` separately records an earlier local Gitleaks 8.30.0 scan of 14 reachable commits; that earlier scope does not establish a full-history scan for the current revision.

## Backend module coverage

Coverage is backend-only. Lower-coverage modules are included rather than hidden.

| Backend module             | Line coverage |
| -------------------------- | ------------: |
| `domain.js`                |       100.00% |
| `demo.js`                  |        97.89% |
| `jobs.js`                  |        96.88% |
| `ledger.js`                |        95.99% |
| `auth.js`                  |        92.91% |
| `workforce/service.js`     |        92.80% |
| `googleWorkspace.js`       |        87.21% |
| `agent.js`                 |        84.13% |
| `razorpay.js`              |        81.26% |
| `routes.js`                |        77.73% |
| `ingest.js`                |        77.32% |
| `server.js`                |        73.47% |
| `operations.js`            |        71.03% |
| `workforce/whatsappWeb.js` |        67.90% |
| `attendanceGateway.js`     |        65.96% |

The aggregate backend coverage is 81.62% lines, 72.20% branches and 80.73% functions. Per-file line percentages and aggregate branch/function percentages have different denominators; they are reported as measured, not added together.

## Regression areas

Tests exercise security and business outcomes across:

- Workspace isolation, session lifecycle, CSRF and unauthorized requests.
- Autonomous recovery eligibility, policy/approval boundaries, deterministic Copilot paths, buyer intent and escalation.
- Signed payment verification, duplicate/replayed events, partial/full settlement, refunds, exact paise accounting and rollback.
- Database initialization, locking, scheduler overlap/shutdown and MySQL/MariaDB compatibility.
- Invoice ingestion, image/file validation and manual review.
- Workforce tasks, attendance, payroll and WhatsApp acknowledgement ordering.
- Google OAuth state, scope, token handling and controlled provider fixtures.
- Demo entry, isolated sessions, simulated workflow, Copilot, reset and exit.

Representative tests: [`agent-security.integration.js`](../tests/agent-security.integration.js), [`autopilot.integration.js`](../tests/autopilot.integration.js), [`razorpay.integration.js`](../tests/razorpay.integration.js), [`database-and-jobs.integration.js`](../tests/database-and-jobs.integration.js), [`google-workspace.integration.js`](../tests/google-workspace.integration.js), [`browser.js`](../tests/browser.js) and [`ui-redesign.js`](../tests/ui-redesign.js).

## Accessibility and performance evidence

The Playwright/axe suite checked 27 states and reported zero axe violations and zero axe review notices. This does not establish full WCAG conformance. Manual screen-reader testing and manual 200% browser-zoom review were not performed.

Across the recorded comparable Linux CI builds, the largest JavaScript chunk changed from 862.42 kB to 624.94 kB; the latest gzip size was 178.48 kB. The recorded reduction is approximately 27.5%. These build measurements are not mixed with local Windows results.

Workflow #24's CI microbenchmarks:

| Operation               | Iterations |      Median |         P95 | Errors |
| ----------------------- | ---------: | ----------: | ----------: | -----: |
| Money and date helpers  |    100,000 |  0.05332 ms |  0.11756 ms |      0 |
| Express health endpoint |        100 | 0.542665 ms | 1.680511 ms |      0 |

These are controlled CI microbenchmarks, not hosted production load tests. No SQL query-count improvement is claimed.

## Verification history

| Release evidence          | Combined tests | Scope                             |
| ------------------------- | -------------: | --------------------------------- |
| Earlier release           |            108 | Earlier unit/integration baseline |
| Intermediate release      |            115 | Earlier unit/integration baseline |
| Previous verified release |            125 | Workflow #22, commit `e096bdb`    |
| Latest verified release   |            128 | Workflow #24, commit `7fcde39`    |

Historical results are kept for context and are not presented as current. MariaDB's repeated 61 integration tests are not added to the combined total.

## Reproduce locally

Use Node.js 24.12.0 or newer (workflow #24 used Node.js 24.15.0). For database tests, use a dedicated loopback MySQL schema ending in `_qa` or `_test`; never use the owner’s business database. The QA harness checks the schema and host and isolates provider credentials and background jobs. Stop if `npm run db:qa` fails.

From PowerShell in the canonical checkout:

```powershell
$env:DB_NAME = 'duespilot_final_qa'
$env:DB_HOST = '127.0.0.1'
$env:DB_PORT = '3306'
npm.cmd test
npm.cmd run lint:all
npm.cmd run check:docs
npm.cmd run format:check
npm.cmd run build
npm.cmd run check:frontend-secrets
npm.cmd run db:qa
npm.cmd run test:integration
npm.cmd run test:coverage
npm.cmd run test:browser
npm.cmd run test:accessibility
npm.cmd run benchmark
npm.cmd audit
npm.cmd audit --omit=dev
git diff --check
Remove-Item Env:DB_NAME, Env:DB_HOST, Env:DB_PORT -ErrorAction SilentlyContinue
```

`db:qa` initializes the isolated QA schema; it is not a production initialization command. Automated provider access is disabled or replaced with deterministic fixtures. Live-provider smoke tests require separate owner authorization and are not part of this matrix. If Chromium is missing, install it with `npx.cmd playwright install chromium` in the QA environment.
