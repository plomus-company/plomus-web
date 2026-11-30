# Direct Google Sheets intake: isolated candidate

This source variant follows the October 1 request to use the existing Google Sheet without an additional database. It is not deployed. Firestore is not imported by this contact path; no Apps Script endpoint, new secret, OAuth grant, SDK or database was added.

## Existing integration preserved

- Existing Google service-account JWT/OAuth → Sheets API values.append transport
- Existing configuration names and precedence in googleSheets.ts
- Existing `문의` sheet A:I nine-column schema and RAW value mode
- Existing required Resend/webhook configuration validation before any effect
- Sheets is now the mandatory primary intake destination; email-only success is not permitted
- Required notification failure after confirmed Sheets storage returns 202, accepted:true, channels.sheets:confirmed. Storage is not presented as failed or undone
- Optional notification failure does not block a confirmed primary intake. `delivery:complete` means Sheets and each required notification were confirmed

A positive Sheets HTTP status alone is insufficient. The response must match the target spreadsheet, exactly one updated row, and a nonempty updated range. Before each append the API reads A1:I1, requires the documented column order, and uses that header range to anchor the append to the intended table. Values are written as RAW strings, including text beginning with formula characters. A concurrent header edit between the read and append can still invalidate this check.

OAuth, header read, append and any backoff share an abort deadline of up to eight seconds. Read/OAuth requests can retry once on 429 or 5xx, and a write retries once only on explicit rate limiting. Authentication rejection invalidates the matching cached token for the next attempt. A definitive append rejection permits a fresh submission. A timeout, transport exception, ambiguous HTTP response or invalid receipt after an append was sent stops notification processing and keeps the result for review.

The admin notification is sent after confirming Sheets. Autoreply still requires admin notification acceptance. Webhook and autoreply run concurrently after the admin attempt. Each notification allows up to eight seconds, so the network budget is up to 24 seconds with all channels configured. The route requests a 30-second platform limit. Host limits and non-network overhead still apply.

The webhook requires an HTTPS DNS hostname configured by the operator. IP literals, local-only hostnames and URL credentials are rejected. Redirects are disabled. A required invalid URL prevents intake, while an optional invalid URL is reported as `not_started`. Configure a trusted public destination and control private-network egress at deployment, since the application does not pin DNS resolutions. Invalid webhook timeout values use eight seconds, and positive values above eight seconds are capped.

## Retry boundary

The API reserves the UUID before calling Sheets. A second request with the same normalized input and key returns `202 contact_in_progress` while delivery runs, or replays the recorded result once it finishes. A different normalized input for a reserved key returns `409 idempotency_conflict`. A confirmed append or an uncertain outcome is retained for 24 hours after completion within that server process. A definitive failure to store releases the reservation. A pending reservation with no recorded outcome expires 24 hours after it starts. `X-Contact-Action: check` can read a matching reservation without triggering any delivery. An unknown check returns `202 manual_review`.

Each server process retains up to 4,096 attempts. At capacity, new attempts receive `503 contact_busy` until space is available. Existing reservations remain protected. Entries hold the payload hash and delivery outcome rather than the submitted fields.

The mounted form keeps a cryptographically generated inquiry key and canonical payload. The first request uses `X-Contact-Action: submit`. Once that request has started, an uncertain attempt's later same-content checks stay entirely in the mounted form and send no HTTP request. This prevents an older API from treating a check POST as another append during a rollback. The API still accepts direct `check` requests with no provider effect, but the form does not rely on that endpoint. Manual review is not a status lookup or a background recovery system.

A definitive `accepted:false, delivery:not_started` response to the initial submit clears the local attempt and permits an edited/fresh retry. Examples include invalid configuration or headers, a token failure before append, and an explicit append rejection. Local rechecks make no network request and cannot receive a later response that clears an already uncertain initial request. Network loss, malformed response or unknown append never unlocks an automatic new append.

Changed content on an unresolved attempt is blocked. The explicit “새 문의로 시작” action warns that the earlier inquiry may already exist and is not cancelled. Only confirmation clears the current intent. Confirmed completion requires `ok:true`, `accepted:true`, `delivery:complete`, and `channels.sheets:confirmed` before clearing inputs.

Known stored status survives notification failure and subsequent checks in the mounted form. `receivedAt` is the same timestamp stored in column A, not a unique lookup receipt. No invented/unrecorded inquiry ID is shown as an authoritative server receipt.

## Limits that remain

- Server-side reservations end when the process exits or the retention period elapses. Separate processes do not share them. New keys, including those generated in a different tab or after a reload, represent separate inquiries
- The guard is mount-local. No PII or attempt state is newly persisted in browser storage. A sessionStorage marker alone would not establish server acceptance and was intentionally left out of this minimal scope
- Local check/manual-review does not automatically retry email/webhook, confirm missing rows, erase rows, or change earlier notifications
- An old form without the required UUID header receives a pre-effect 400 from the new API. Refresh the page before submitting again. A new form receiving an old API response keeps the result uncertain and does not re-POST when asked to review
- Required-channel completion can be replayed while the reservation remains available. Operators must inspect the existing Sheet and notification provider separately for uncertain cases or lost reservations
- Resend gets distinct admin/autoreply keys as defense in depth. This does not establish frozen cross-request rendering, unlimited provider deduplication, or exactly-once mail. No automatic notification retry was added
- The app rate limiter uses bounded per-process IP buckets. A cross-instance limit requires a rate rule at the platform edge
- A notification channel marked `confirmed` received an HTTP success from its provider. `rejected` means the provider returned an explicit client error, `unknown` means delivery could not be confirmed, and `not_started` means no request was sent. Disabled channels and autoreply skipped after admin failure are omitted. HTTP acceptance cannot establish inbox delivery or downstream webhook processing
- Headers and metadata are unchanged; no added hidden tab, developer metadata, automatic cleanup or retention migration

## Alternatives deliberately not implemented

Google Sheets developer metadata and atomic batchUpdate are useful primitives, but metadata key/value storage is limited to 30,000 characters per spreadsheet scope plus 30,000 per tab scope. Full per-inquiry hashes would exhaust this quickly, and short numeric IDs can collide. No capped metadata ledger was adopted.

A single Apps Script writer plus a same-Sheet ledger could support stronger coordination, but requires a new authorized/deployed/authenticated endpoint, consistent writers and conservative ambiguous-write recovery. It is not part of this request's minimal change.

References:
- https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/append
- https://developers.google.com/workspace/sheets/api/guides/metadata#metadata_storage_limits
- https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/batchUpdate
- https://developers.google.com/apps-script/reference/lock/lock-service

## Before production

Verify existing Vercel variable names/target environment without disclosing secret values; verify the existing service account still has access to the exact sheet; review required Resend/webhook settings; explicitly approve app deployment and a bounded synthetic inquiry to the Sheet and configured notification recipients. Do not create a new credential or OAuth grant as an implicit repair. No live write, message, deployment or account change was performed in this work.
