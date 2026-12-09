# Testing and evidence

## Protected release

`v1.1.0-stable` points to `c8c52b704110a4c45a1b4e3398c4ab698bebf9f7`. GitHub [quality run 48376583635](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48376583635) passed 59 unit, 56 integration and 115 combined tests. That CI run measured 80.27% lines, 71.12% branches and 79.63% functions. `v1.0.0-stable` remains at `cb1420ab9df3b0a62022db210595f07816ab5bd8`.

## Local sprint, 10 December 2026

The protected checkout and candidate were measured on Windows with Node.js 24.15.0. Database tests used only `duespilot_final_qa` on loopback. Provider behavior came from deterministic fixtures. The candidate has no GitHub CI run yet.

| Check                                     | Protected local checkout                                 | Local candidate                                          |
| ----------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| Unit                                      | 59 tests at the protected release                        | 64 passed, 0 failed or skipped                           |
| Integration                               | 56 tests at the protected release                        | 61 passed, 0 failed or skipped                           |
| Combined backend coverage                 | 115/115, 80.30% lines, 70.99% branches, 79.63% functions | 125/125, 81.57% lines, 71.87% branches, 80.34% functions |
| Largest minified JS chunk                 | 362.68 kB, 111.27 kB gzip                                | 362.68 kB, 111.27 kB gzip                                |
| Benchmark, 100,000 money/date iterations  | Median 0.0317 ms, p95 0.0811 ms, 0 errors                | Median 0.0295 ms, p95 0.0448 ms, 0 errors                |
| Benchmark, 100 loopback liveness requests | Median 0.3894 ms, p95 1.1632 ms, 0 errors                | Median 0.4518 ms, p95 2.0277 ms, 0 errors                |

The benchmark checks small local workloads and shows variation in health request timing. It does not measure hosted latency, database load or real provider throughput. The protected CI build reported 624.94 kB. No candidate Linux CI build exists for comparison.

### Coverage by targeted module

| Module                 | Lines before → after | Branches before → after | Functions before → after |
| ---------------------- | -------------------- | ----------------------- | ------------------------ |
| `jobs.js`              | 38.14% → 96.88%      | 94.12% → 82.93%         | 60.00% → 65.00%          |
| `attendanceRuntime.js` | 56.67% → 73.15%      | 70.00% → 77.55%         | 76.47% → 87.50%          |
| `attendanceGateway.js` | 61.70% → 65.96%      | 46.15% → 72.22%         | 41.67% → 50.00%          |
| `server.js`            | 65.91% → 70.45%      | 72.92% → 74.55%         | 52.94% → 70.59%          |
| `normalize.js`         | 79.55% → 95.45%      | 60.29% → 76.32%         | 76.92% → 84.62%          |
| `ledger.js`            | 94.76% → 95.99%      | 68.57% → 70.59%         | 85.00% → 85.00%          |
| `ingest.js`            | 77.63% → 78.25%      | 74.18% → 75.12%         | 88.89% → 88.89%          |

The scheduler's branch percentage dropped as previously unexecuted scheduler functions entered the branch report. The additional tests assert actual database state, provider isolation and shutdown behavior. The suite still includes `backend/**/*.js`.

The repeat run passed all 125 tests with 81.52% line, 71.75% branch and 80.34% function coverage. A third run passed all 125 tests under the raised floors of 80% lines, 71% branches and 79% functions. It measured 81.57% lines, 71.90% branches and 80.34% functions.

### Quality checks

- Lint, formatting, production build, frontend secret-marker scan and QA schema initialization passed. The bundle scan checked 16 assets.
- Both dependency audits reported zero vulnerabilities. Gitleaks 8.30.0 scanned all 14 reachable commits with no unignored findings. The candidate file scan passed separately.
- Playwright passed the browser journey twice. The accessibility run checked 27 states with zero axe violations and no manual-review notices. The suite checks responsive widths from 320 to 1440 pixels, drawer keyboard navigation and focus restoration. A dedicated screen-reader and browser zoom review remains unverified.
- The Demo browser workflow uses synthetic recovery events and simulated settlement. Hosted worker availability and live provider delivery require separate verification.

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
