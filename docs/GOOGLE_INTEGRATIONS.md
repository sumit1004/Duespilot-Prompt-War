# Google and Firebase setup

Google login and Google Workspace authorization are separate. Business data remains in the configured MySQL/MariaDB database. Demo Mode never opens provider credentials or sends requests to Google.

## Firebase Google sign-in

1. In [Firebase Console](https://console.firebase.google.com/), create or select the project and add a Web app. Copy its API key, Auth domain, project ID and app ID into the Web variables below.
2. Open **Authentication → Sign-in method**, enable **Google**, select the support email and save.
3. Under **Authentication → Settings → Authorized domains**, add `localhost` for local testing and the exact production app hostname. Do not add wildcard domains.
4. In **Project settings → Service accounts**, create a Firebase Admin SDK service account. Store the project ID, service account email and private key only on the backend. Do not expose the private key through Vite or frontend variables.
5. Set the matching `FIREBASE_PROJECT_ID` on both Web and Admin configuration. Existing email/password accounts are never merged by email. Sign in to the existing account first and use **Settings → Account → Google account linking**.

```dotenv
FIREBASE_WEB_API_KEY=
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_WEB_APP_ID=1:...:web:...
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-...@your-project-id.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

Until all Web and Admin values are present, the site shows setup-required and keeps email/password login working. Admin verifies signature, revocation, audience, Google provider and verified email before creating or linking a MySQL identity.

## Google Workspace OAuth

1. In [Google Cloud Console](https://console.cloud.google.com/), select the same or a separate project. Configure the **Google Auth Platform** consent screen (branding, audience and test users as appropriate).
2. Create **OAuth client ID → Web application**. Add the application origin under Authorized JavaScript origins, for example `http://localhost:5173` locally and `https://app.example.com` in production.
3. Add the exact callback URI under Authorized redirect URIs: `http://localhost:5000/api/google-workspace/callback` locally; in production use `https://YOUR_PUBLIC_API_HOST/api/google-workspace/callback` (same host as the API). Set `GOOGLE_OAUTH_REDIRECT_URI` to that exact URI.
4. Enable only the APIs needed by the capabilities the owner will connect: Google Sheets API, Google Drive API, Google Calendar API, Google Docs API, and optionally Gmail API. Consent is requested per capability.
5. Generate a unique 32-byte token-encryption key: `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`. Put it in a secret manager for hosted production; do not commit it.
6. Restart the backend after setting values. Open **Settings → Integrations → Connect Google Workspace** and grant the individual capability. The UI reports each scope separately. Real connectivity is reported only after the OAuth callback and provider identity response succeed.

```dotenv
GOOGLE_OAUTH_CLIENT_ID=
GOOGLE_OAUTH_CLIENT_SECRET=
GOOGLE_OAUTH_REDIRECT_URI=http://localhost:5000/api/google-workspace/callback
GOOGLE_TOKEN_ENCRYPTION_KEY=
```

Current least-privilege capability scopes:

- Sheets: `spreadsheets` plus `drive.metadata.readonly` to find spreadsheet files.
- Drive: `drive.file` for app-created or user-authorized files.
- Calendar: `calendar.events`; DuesPilot does not add attendees or send invitations.
- Docs: `documents`.

OAuth state is random, hashed in MySQL, tied to the signed-in user and workspace, expires after ten minutes, and is consumed once. Refresh tokens are encrypted with AES-256-GCM. Disconnect revokes the provider token and removes local credentials. Business data is never moved to Google.

## Maps

Enable **Maps Embed API**. Create a browser key, restrict its HTTP referrers to the local and production app origins, and restrict the key to Maps Embed API. Set `GOOGLE_MAPS_API_KEY`. The key is intended for the browser and must be protected by those restrictions. The Attendance settings map previews the saved office coordinates; coordinate entry and server-side distance checks remain available if Maps is not configured. GPS is not guaranteed proof of physical presence.

## Not configured in this rollout

Firebase Cloud Messaging push delivery and automatic Calendar synchronization are not enabled by these variables. In-app notifications remain available. The Google Gmail REST adapter is deferred; existing SMTP/IMAP stays active and unchanged.
