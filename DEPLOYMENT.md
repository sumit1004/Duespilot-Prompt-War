# DuesPilot deployment

Serve the Vite build and API through one persistent Express process. MySQL holds invoice files, sessions, ledger entries and scheduled work. The process needs outbound Gmail TLS on 465 and 993, Gemini HTTPS on 443, and private MySQL connectivity.

## Local build and production cookie requirements

From PowerShell at the repository root:

```powershell
npm ci
npm run build
$env:NODE_ENV='development'
$env:HOST='127.0.0.1'
$env:PORT='5000'
$env:FRONTEND_URL='http://localhost:5000'
npm start
```

Open http://localhost:5000 for a local development-mode smoke check. Production mode must use an HTTPS reverse proxy, an HTTPS `FRONTEND_URL` and `COOKIE_SECURE=true`; do not run a production session over plain HTTP. Use `/health/live` for process liveness and `/health/ready` for database readiness. Keep the laptop awake, Windows MySQL running and the Node process supervised. Configure a service manager with the repository as the working directory and restart on failure. Shutdown stops job intake, drains in-flight work and closes the pool.

## MilesWeb Node.js hosting

Deploy the repository to the application directory configured in mPanel, install dependencies with `npm ci`, and build the React app with `npm run build`. Configure the persistent worker to run `npm start` from the repository root. `npm start` runs only the Express server; do not use `npm run dev` or start Vite/cloudflared in hosted production. The server serves `frontend/dist` and preserves React Router deep links. It exits with a clear message if a production build is missing.

Set private production environment variables in mPanel (never commit them). Confirm that the reverse proxy overwrites untrusted forwarded headers before relying on them:

```dotenv
NODE_ENV=production
HOST=0.0.0.0
PORT=3000
COOKIE_SECURE=true
FRONTEND_URL=https://duespilot.herositepro.com
PUBLIC_BASE_URL=https://duespilot.herositepro.com
DB_SOCKET_PATH=/run/mysqld/mysqld.sock
TRUST_PROXY=loopback,10.169.10.138
ATTENDANCE_PUBLIC_ORIGIN=https://duespilot.herositepro.com
ATTENDANCE_RUNTIME_MANAGED=false
```

Keep the database host, name, user and password in the hosting environment. `DB_SOCKET_PATH` is optional; when set, mysql2 connects over that Unix socket while retaining the normal credentials and TLS/public-key safeguards. If the provider changes its reverse proxy, verify its source address and forwarded-header behavior, then update `TRUST_PROXY` with that exact IP or a narrow CIDR. The application rejects broad and malformed proxy ranges and never enables unrestricted proxy trust. Keep `COOKIE_SECURE=true`; do not work around proxy configuration by weakening session cookies or CSRF checks.

`GET /health/attendance` returns the attendance-gateway health contract only when the database is reachable and, in production, the configured public origin is valid HTTPS. This checks service readiness, not a worker's physical presence. `GET /health/ready` checks the database. Run the additive database initializer (`npm run db:init`) against the intended production schema during a controlled deployment window after taking a private backup. Do not copy production data or secrets to a local machine.

The mPanel automatic worker's NVM initialization issue remains a hosting-side item to verify with MilesWeb; a successful manual `npm start` does not establish that the supervisor is fixed. Do not delete hosting locks or alter its NVM setup as an application deployment step.

## Database and backups

Use the existing configured database. Before a schema update, take a private Workbench data and structure export with routines, views and binary documents included, or use mysqldump with --single-transaction and --hex-blob. Verify a restore in a separate database. Run npm run db:init against the intended database. The live-only view isolates historical test communications while preserving their records. Keep private backups off the public web root, with restricted access. Use a dedicated least-privilege MySQL application account for a public rollout and keep the database on loopback or a private network. Configure an encrypted backup destination and a retention policy before long-term operation.

## Protected temporary access & public Razorpay webhooks

An authorized Cloudflare account, a hostname in that account and an Access policy are needed. In Cloudflare Zero Trust, create a self-hosted Access application for the hostname and allow only the owner and approved judges. Create a named Tunnel, install its connector on this computer using the dashboard's local command, and route only the hostname's HTTP service to http://127.0.0.1:5000. Keep the connector token private. Set `FRONTEND_URL` and `PUBLIC_BASE_URL` to the exact public HTTPS origin and `COOKIE_SECURE=true` before restarting Node. The server trusts loopback by default; configure any additional verified proxy explicitly through `TRUST_PROXY`. Keep application login enabled. [Cloudflare Tunnel documentation](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/)

Note for Razorpay live webhooks and buyer payment callbacks:

- `POST /api/webhooks/razorpay` must be reachable over HTTPS by Razorpay webhook servers without interactive Cloudflare Access prompts (configure an Access bypass policy strictly scoped to `/api/webhooks/razorpay` and optionally buyer-facing `/payment/status` and `/api/payment-status`, relying on HMAC-SHA256 signature verification with `RAZORPAY_WEBHOOK_SECRET` and `RAZORPAY_KEY_SECRET` at the application layer).
- Register `${PUBLIC_BASE_URL}/api/webhooks/razorpay` in Razorpay Dashboard → Webhooks and complete `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, and `RAZORPAY_EXPECTED_ACCOUNT_ID` in `backend/.env`. See [RAZORPAY_SETUP.md](RAZORPAY_SETUP.md).

From a second device, verify that anonymous users encounter Access, sign in with the authorized account, refresh a protected deep link, and repeat the invoice approval and real buyer reply workflow. Check that private documents require workspace authentication, sync advances with the browser closed, and balances and attachments persist after a controlled restart. For rollback, stop the tunnel connector and restore the local development origin. Do not weaken the production secure-cookie setting.

## Hosting assessment

### Owner-approved release and rollback

Verify the submission form's hosting requirement before choosing a destination. The current public URL uses MilesWeb. If the form requires Cloud Run, obtain organizer confirmation before submitting any MilesWeb URL. A Cloud Run migration would need separately verified database connectivity, durable WhatsApp session storage and scheduling that works with the selected instance lifecycle.

1. Record the currently deployed commit and keep its release directory, built assets and private configuration intact. The stable source fallback is `cb1420ab9df3b0a62022db210595f07816ab5bd8` (`v1.0.0-stable`). Back up the database and record where the uploads and linked-device sessions are kept.
2. After the owner approves a candidate with successful CI, stage that exact commit in a separate release directory on the authorized host. Run `git rev-parse HEAD` and compare it with the approved SHA. Build with Node.js 24.15.0 using `npm ci` and `npm run build`.
3. Point the release at the existing private environment, storage and MySQL socket. Keep one active scheduler and WhatsApp process. This candidate needs no schema migration. Switch the mPanel application root to the staged release and start it with `npm start`.
4. Verify `/health/live`, `/health/ready` and the configured `/health/attendance` endpoint. In a fresh browser, verify landing, Demo entry, simulated recovery and payment, Copilot, reset and exit at mobile and desktop sizes. Verify owner login and integration status with owner authorization. Use controlled accounts for separately authorized live provider checks.
5. If a required smoke check fails, stop the candidate worker, point mPanel back at the recorded release directory and start the previous build with its saved configuration. Recheck the same health URLs and critical workflow. This rollback retains the database and stored sessions. Resolve any hosting supervisor issue before promising unattended availability.

If the previous build predates the Workspace OAuth fix, disable new Workspace authorization by removing its client configuration before running that build. A previously exposed Google OAuth client secret should be rotated before restoring OAuth on a fixed build.

Render Free blocks outbound SMTP on 465 and 587. Railway restricts SMTP to Pro and above. Vercel Functions have bounded invocation durations. These options do not meet this implementation's combined Gmail and continuous-worker requirements. No cloud host egress was tested. The verified networking path is this machine. [Render](https://render.com/docs/free) · [Railway](https://docs.railway.com/networking/outbound-networking) · [Vercel](https://vercel.com/docs/functions/limitations)

For an always-on server, verify both Gmail logins, Gemini (`Settings → AI Engine → Test AI Connection`), database access, storage restoration and the real mail round trip on that host before switching the hostname. Configure `FRONTEND_URL` and `PUBLIC_BASE_URL` cleanly (both loopback `localhost`/`127.0.0.1` ports are permitted automatically in local non-HTTPS dev). An uncertain send requires checking Gmail Sent before any retry. A missing reply requires checking sender, invoice reference or headers, the last successful sync, and whether the backend is running.
