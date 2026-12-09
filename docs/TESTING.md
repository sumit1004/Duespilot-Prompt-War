# Testing and evidence

## Published baseline

The latest verified source commit before this local candidate is `e096bdb44721da97d1cf2cfba15f35b16c408457`. GitHub [quality run 48391265157](https://github.com/sumit1004/Duespilot-Prompt-War/actions/runs/48391265157) passed 125 tests, with 81.51% line, 72.01% branch and 80.34% function coverage. Browser and accessibility regression, audits, Gitleaks, frontend secret scanning, production build and benchmark also passed in that workflow. The protected `v1.1.0-stable` tag remains on `c8c52b704110a4c45a1b4e3398c4ab698bebf9f7`.

## Current local candidate — 10 December 2026

These are fresh local results from the uncommitted working tree based on `e096bdb`. They are not a new CI run. Tests used only the isolated `duespilot_final_qa` schema on loopback MySQL 8 and a disposable local MariaDB 11.4.9 instance. Automated provider behavior was isolated by `tests/qa.js`; no production records or live provider accounts were used.

| Check                                 | Current result                                                                                        |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Offline unit tests                    | 67 passed, 0 failed, 0 skipped                                                                        |
| MySQL integration suite               | 61 passed, 0 failed, 0 skipped                                                                        |
| MariaDB 11.4 integration suite        | 61 passed, 0 failed, 0 skipped                                                                        |
| Combined MySQL coverage suite         | 128 passed, 0 failed, 0 skipped                                                                       |
| Backend coverage                      | 81.70% lines, 71.89% branches, 80.73% functions; enforced floors 80%, 71%, 79%                        |
| Browser regression                    | Passed                                                                                                |
| Accessibility and responsive checks   | 27 states; 0 axe violations, 0 manual-review notices                                                  |
| Lint, format, documentation integrity | Passed                                                                                                |
| Production build                      | Passed; largest minified JavaScript chunk 362.68 kB (111.26 kB gzip)                                  |
| Frontend secret-marker scan           | Passed across 16 generated assets                                                                     |
| Full and production dependency audits | 0 vulnerabilities reported in each                                                                    |
| Benchmark                             | 0 errors; money/date median 0.0334 ms, p95 0.0638 ms; loopback health median 0.3875 ms, p95 1.3437 ms |
| QA initialization                     | Passed against both isolated QA servers                                                               |

The MariaDB run exercises the workforce settings lock and JSON reminder query syntax against MariaDB 11.4.9. The MySQL integration and coverage runs exercise the same application behavior on MySQL. All six visible Copilot sample instructions now have response assertions in the isolated Demo integration flow.

Two complete MySQL coverage runs before the final server-error unit test passed 127/127 (81.69% lines, 71.92–71.93% branches, 80.73% functions). The final 128-test coverage run passed with the results above. Browser regression passed twice; accessibility passed once across 27 states.

The benchmark is a small local microbenchmark, not production load evidence. No controlled before/after performance claim is made. Manual screen-reader testing and manual 200% browser-zoom review were not performed. A Gitleaks executable was unavailable for scanning this uncommitted working tree; the published baseline's full-history scan passed in workflow 48391265157, but that historical result does not cover these local changes.

## Reproduce locally

Run from the canonical checkout in a PowerShell session dedicated to QA. Use only a loopback schema ending in `_qa` or `_test`; the test guard rejects the configured application database and remote hosts. Install dependencies with `npm.cmd ci` if needed. If Chromium is unavailable, install it using `npx.cmd playwright install chromium`.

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
gitleaks git --redact --log-opts='--all' --gitleaks-ignore-path .gitleaksignore .
Remove-Item Env:DB_NAME, Env:DB_HOST, Env:DB_PORT -ErrorAction SilentlyContinue
```

The database port can be changed to the disposable MariaDB service port when checking MariaDB compatibility. Stop if QA initialization fails. Generated builds, test reports and disposable database files must remain ignored and must not be committed. Demo provider effects are simulated and do not establish live delivery or settlement.
