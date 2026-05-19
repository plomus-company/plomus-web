# Contact Routing

Last updated: 2026-05-19

`/contact` submissions are handled by `POST /api/contact`.

## Destinations

1. Google Sheets append, when configured.
2. Resend admin notification email.
3. Optional Resend autoreply to the submitter.
4. Optional webhook delivery.

The production admin notification recipient should be:

```text
admin.plomus@gmail.com
```

Set this explicitly in Vercel Production:

```text
CONTACT_RESEND_TO=admin.plomus@gmail.com
CONTACT_RESEND_REQUIRED=true
```

## Google Sheets Setup

Create a Google Cloud service account, enable Google Sheets API, and share the target spreadsheet with the service account email as an editor.

Recommended service account:

```text
plomus-web-contact-sheets@plomus-web-prod.iam.gserviceaccount.com
```

The email above is valid after creating service account ID `plomus-web-contact-sheets` in Google Cloud project `plomus-web-prod`.

B mode is the primary configuration for this project, matching `plomus-mvp-starter`.

Required Vercel Production variables:

```text
GOOGLE_SHEET_ID=<spreadsheet id>
GOOGLE_SHEET_NAME=문의
GOOGLE_SERVICE_ACCOUNT_EMAIL=<service-account@project.iam.gserviceaccount.com>
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
CONTACT_GOOGLE_SHEETS_REQUIRED=true
```

Contact-prefixed variables are still supported for backward compatibility:

```text
CONTACT_GOOGLE_SHEETS_SPREADSHEET_ID=<spreadsheet id>
CONTACT_GOOGLE_SHEETS_SHEET_NAME=문의
CONTACT_GOOGLE_SERVICE_ACCOUNT_EMAIL=<service-account@project.iam.gserviceaccount.com>
CONTACT_GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

JSON credentials are also accepted as a fallback:

```text
CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON_BASE64=<base64 encoded service account JSON>
```

B mode variables take precedence when more than one naming style is set.

## Sheet Columns

Add these headers to row 1:

```text
접수시각(ISO) | 접수시각(KST) | 문의유형 | 문의유형값 | 이름 | 회사/소속 | 이메일 | 메시지 | 유입경로
```

The API appends one row per accepted inquiry.

Check or write the header row using the same service account credentials:

```bash
npm run sheets:contact:check
npm run sheets:contact:migrate
```

`sheets:contact:migrate` writes row 1 only. It does not create the spreadsheet or share access.

## Firebase CLI Notes

This repository is linked locally to Firebase project `plomus-web-prod` for Firebase CLI operations. Firebase CLI can select the project and manage Firebase Hosting/App Hosting resources, but it does not create Google Cloud IAM service accounts. Service account creation and JSON key download must be done in Google Cloud IAM or with `gcloud`.

Current project facts:

```text
Firebase project: plomus-web-prod
Project number: 394198689849
Hosting site: plomus-web-prod
Default Firebase URL: https://plomus-web-prod.web.app
```

## Verification

Local validation without production credentials:

```bash
npm run typecheck
npx playwright test e2e/contact.spec.ts --project=chromium
```

Production validation after Google Sheets env is configured:

```bash
curl -fsS https://www.plomus.com/contact >/dev/null
```

Then submit a controlled test inquiry from the live form and confirm:

- A new row appears in the Google Sheet.
- `admin.plomus@gmail.com` receives the admin notification email.
- The submitter receives the autoreply unless `CONTACT_RESEND_AUTOREPLY_DISABLED=true`.
