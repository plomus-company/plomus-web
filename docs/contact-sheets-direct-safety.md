# Direct Google Sheets intake: isolated candidate

This source variant follows the October 1 request to use the existing Google Sheet without an additional database. It is not deployed. Firestore is not imported by this contact path; no Apps Script endpoint, new secret, OAuth grant, SDK or database was added.

## Existing integration preserved

- Existing Google service-account JWT/OAuth → Sheets API values.append transport
- Existing configuration names and precedence in googleSheets.ts
- Existing `문의` sheet A:I nine-column schema and RAW value mode
- Existing required Resend/webhook configuration validation before any effect
- Sheets is now the mandatory primary intake destination; email-only success is not permitted
- Required notification failure after confirmed Sheets storage returns 202, accepted:true, channels.sheets:confirmed. Storage is not presented as failed or undone
- Optional notification failure does not block a confirmed primary intake

A positive Sheets HTTP status alone is insufficient: the response must match the target spreadsheet, exactly one updated row, and a nonempty updated range. Exceptions, timeouts and invalid receipts are uncertain outcomes. They stop notification processing and never produce complete/success.

OAuth fetch and its response body share an 8-second abort deadline. Append and existing notification calls retain their abort deadlines. These are cooperative network deadlines, not a complete platform execution timeout.

## Honest retry boundary

There is no durable server-side inquiry ledger, uniqueness constraint or cross-process deduplication.

The mounted form keeps a cryptographically generated inquiry key and canonical payload. The first request uses `X-Contact-Action: submit`. Once that request has started, an uncertain attempt's later same-content checks stay entirely in the mounted form and send no HTTP request. This prevents an older API from treating a check POST as another append during a rollback. The API still accepts direct `check` requests with no provider effect, but the form does not rely on that endpoint. Manual review is not a status lookup or a background recovery system.

A definitive `accepted:false, delivery:not_started` response to the initial submit clears the local attempt and permits an edited/fresh retry. Examples include validation/configuration/token failure before append. Local rechecks make no network request and cannot receive a later response that clears an already uncertain initial request. Network loss, malformed response or unknown append never unlocks an automatic new append.

Changed content on an unresolved attempt is blocked. The explicit “새 문의로 시작” action warns that the earlier inquiry may already exist and is not cancelled. Only confirmation clears the current intent. Confirmed completion requires `ok:true`, `accepted:true`, `delivery:complete`, and `channels.sheets:confirmed` before clearing inputs.

Known stored status survives notification failure and subsequent checks in the mounted form. `receivedAt` is the same timestamp stored in column A, not a unique lookup receipt. No invented/unrecorded inquiry ID is shown as an authoritative server receipt.

## Limits that remain

- A deliberately repeated initial-submit HTTP request, other browser tab, refreshed/remounted form, other client or concurrent server process can still append the same inquiry again. The Idempotency-Key header is a client inquiry identifier in this variant; it is not a server exactly-once guarantee
- The guard is mount-local. No PII or attempt state is newly persisted in browser storage. A sessionStorage marker alone would not establish server acceptance and was intentionally left out of this minimal scope
- Local check/manual-review does not automatically retry email/webhook, confirm missing rows, erase rows, or change earlier notifications
- An old form without the required UUID header receives a pre-effect 400 from the new API. Refresh the page before submitting again. A new form receiving an old API response keeps the result uncertain and does not re-POST when asked to review
- Required-channel completion cannot be reconstructed across requests without durable state. Operators must inspect the existing Sheet and notification provider separately for uncertain cases
- Resend gets distinct admin/autoreply keys as defense in depth. This does not establish frozen cross-request rendering, unlimited provider deduplication, or exactly-once mail. No automatic notification retry was added
- Existing per-process IP buckets are rate limiting only, not distributed deduplication
- HTTP acceptance is not proof that an email was received/read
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
