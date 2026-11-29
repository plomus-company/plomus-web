# Contact Routing

Last updated: 2026-05-20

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

Current production sheet:

```text
https://docs.google.com/spreadsheets/d/1DMoh636y61XoM-GkXAVynQp108gaxOIvSFuF83r2zzI/edit
```

Current service account:

```text
firebase-adminsdk-fbsvc@plomus-web-prod.iam.gserviceaccount.com
```

Do not document or commit the private key. Keep it only in local ignored env files and Vercel environment variables.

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

Current row 1 has been created with the headers above.

## Request limits

The API accepts five requests per client per minute by default and reports the remaining wait in `Retry-After` on a `429` response. Set `CONTACT_RATE_LIMIT_MAX` and `CONTACT_RATE_LIMIT_WINDOW_MS` to positive integers to change the limit and window. The Vercel runtime uses the platform's forwarded client IP. On other hosts, enable `CONTACT_TRUST_PROXY=true` only when a trusted proxy overwrites `X-Forwarded-For` and is the sole ingress. Requests without a trusted, valid IP share one bucket. Each server process holds up to 4,096 IP buckets.

Submit requests require a UUID v4 `Idempotency-Key`, which the form already generates. Clients can reuse the same key and payload while the local reservation is available. See [Direct Google Sheets intake](contact-sheets-direct-safety.md) for response codes, retention, and concurrent request handling.

## Contact Topic Prefill

Service pages link to `/contact` with a `topic` query parameter so the inquiry type is selected before the user types:

| Source | URL | Selected topic |
| --- | --- | --- |
| AI 발주·제안 자동화 | `/contact?topic=decisioning-beta` | AI 발주·제안 베타 |
| 모바일 커머스 운영 플랫폼 | `/contact?topic=commerce-beta` | 커머스 베타 |

The form also asks for current situation, desired schedule, reference URL, and budget range in the message placeholder. This improves first-response quality without adding more required fields.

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

Environment validation:

```bash
npm run sheets:contact:check
```

Production validation after Google Sheets env is configured:

```bash
curl -fsS https://www.plomus.com/contact >/dev/null
```

Then submit a controlled test inquiry from the live form and confirm:

- A new row appears in the Google Sheet.
- `admin.plomus@gmail.com` receives the admin notification email.
- The submitter receives the autoreply unless `CONTACT_RESEND_AUTOREPLY_DISABLED=true`.

Latest production evidence: a controlled live inquiry returned `200 {"ok":true}` and the Google Sheet row count increased on 2026-05-20.
