# Testing and evidence

## Stable release

Commit `cb1420ab9df3b0a62022db210595f07816ab5bd8` is tagged `v1.0.0-stable`. Its [quality run 48363186466](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48363186466) and [run 48361717545](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48361717545) passed. The clean Windows checkout reproduced 108/108 combined tests with 77.87% line, 70.88% branch and 76.48% function coverage.

## Local candidate, 9–10 December 2026

These results apply to the reviewed working-tree diff on the stable commit. The candidate used Windows, Node.js 24.15.0, local Chromium and the loopback schema `duespilot_final_qa`. Google, Firebase, WhatsApp, Gmail, Gemini and Razorpay tests used synthetic data and provider fixtures. No business database or live provider account was used in QA.

| Check                               | Fresh result                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit                                | 59 passed, 0 failed or skipped.                                                                                                                                                                                                                                                                                                                                               |
| Integration                         | 56 passed, 0 failed or skipped.                                                                                                                                                                                                                                                                                                                                               |
| Combined coverage                   | 115 passed, 0 failed or skipped. 80.40% lines, 70.88% branches, 79.63% functions across `backend/**/*.js`. A separate earlier execution measured 80.43%, 71.19%, 79.63%. The new floors are 79%, 70% and 78%, respectively.                                                                                                                                                   |
| Browser                             | Passed twice after fixing the Demo exit capture race and again after a lint correction to its diagnostics. Two other Windows invocations exited with 0xC0000409 before a Playwright result. The final serial run exited 0. The harness reads the real server response and forwards it to the browser before navigation. Existing HTTP and session assertions remain in place. |
| Accessibility and responsive layout | Passed with 0 axe violations and 0 manual-review notices on audited states. Authenticated route widths: 320, 360, 375, 390, 414, 768, 1024, 1280 and 1440 px. Integration disclosures were opened and closed with Enter and Space. Manual screen-reader and zoom checks were not performed.                                                                                   |
| Build, lint, format and diff        | Passed. Vite transformed 2,239 modules.                                                                                                                                                                                                                                                                                                                                       |
| Secret scans                        | Gitleaks 8.30.0 scanned all 13 reachable commits and reported zero unignored leaks. A separate scan covered the candidate source changes. Frontend secret-marker scan passed on 16 generated assets.                                                                                                                                                                          |
| npm dependency audits               | Full and production-only audits each reported zero vulnerabilities.                                                                                                                                                                                                                                                                                                           |
| QA schema                           | Initialized successfully. The integration fixture repeated initialization twice and verified synthetic invoice and balance preservation.                                                                                                                                                                                                                                      |
| Benchmark                           | Both workloads reported zero errors. See comparable timings below.                                                                                                                                                                                                                                                                                                            |

### Local before and after

| Workload                               | Stable checkout                 | Local candidate                 |
| -------------------------------------- | ------------------------------- | ------------------------------- |
| Largest minified JavaScript chunk      | 513.18 kB, 148.66 kB gzip       | 362.68 kB, 111.27 kB gzip       |
| Money/date helpers, 100,000 iterations | 0.0329 ms median, 0.0627 ms p95 | 0.0310 ms median, 0.0541 ms p95 |
| Loopback `/health/live`, 100 requests  | 0.4153 ms median, 1.3603 ms p95 | 0.4491 ms median, 1.3740 ms p95 |

These runs used the same Windows checkout and Node.js version. The timing differences are small and varied between runs. The benchmark does not exercise the database, real providers or concurrent production traffic. The isolated integration suites assert scheduler effects, deterministic paths with zero Gemini calls, payment idempotency and exact ledger balances.

## Reproduce locally

Run from the canonical checkout. Use a Windows PowerShell session dedicated to QA. Install dependencies with `npm.cmd ci` if needed. If Chromium is unavailable, install it with `npx.cmd playwright install chromium`.

```powershell
$env:DB_NAME = 'duespilot_final_qa'
$env:DB_HOST = '127.0.0.1'
$env:DB_PORT = '3306'
npm.cmd test
npm.cmd run lint:all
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
gitleaks git --redact --log-opts='--all' --gitleaks-ignore-path .gitleaksignore .
Remove-Item Env:DB_NAME, Env:DB_HOST, Env:DB_PORT -ErrorAction SilentlyContinue
```

Stop before DB-backed checks if the QA initializer fails. The QA guard rejects the configured application schema and non-loopback hosts. The history scan requires a trusted Gitleaks executable and a complete Git clone. Generated test artifacts are ignored. The local Playwright result covers the [Demo walkthrough](DEMO.md) and cannot establish live delivery or settlement.
