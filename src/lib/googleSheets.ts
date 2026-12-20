import { createHash, createSign } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";
import type { ContactInput } from "@/lib/contactEmail";

type ServiceAccountCredentials = {
  clientEmail: string;
  privateKey: string;
};

type SheetsConfig = ServiceAccountCredentials & {
  spreadsheetId: string;
  sheetName: string;
};

export type ContactSheetAttempt = { key: string; fingerprint: string };
export type StoredContactAttempt = { receivedAt: string } | { conflict: true };

type AppendResult =
  | { configured: false; ok: true }
  | { configured: true; ok: true; receipt: { updatedRange: string } }
  | { previous: StoredContactAttempt }
  | {
      configured: boolean;
      ok: false;
      reason: "config" | "token" | "header" | "lookup" | "deadline" | "rejected" | "unknown" | "abort";
    };

type AccessToken = { value: string; credentialsId: string; expiresAt: number };
type SheetsDeadline = { signal: AbortSignal; expiresAt: number };

const OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";
const MAX_SHEETS_TIMEOUT_MS = 8000;
let cachedToken: AccessToken | undefined;

function normalizePrivateKey(value: string) {
  return value.replace(/\\n/g, "\n");
}

function parseJsonCredentials(): ServiceAccountCredentials | undefined {
  const json =
    process.env.CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON?.trim() ||
    (process.env.CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON_BASE64
      ? Buffer.from(
          process.env.CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON_BASE64,
          "base64",
        ).toString("utf8")
      : "");

  if (!json) return undefined;

  try {
    const parsed = JSON.parse(json) as {
      client_email?: string;
      private_key?: string;
    };
    if (!parsed.client_email || !parsed.private_key) return undefined;
    return {
      clientEmail: parsed.client_email,
      privateKey: normalizePrivateKey(parsed.private_key),
    };
  } catch {
    return undefined;
  }
}

function getSheetsConfig(): SheetsConfig | undefined {
  const spreadsheetId =
    process.env.GOOGLE_SHEET_ID?.trim() ||
    process.env.CONTACT_GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  if (!spreadsheetId) return undefined;

  const serviceAccountEmail =
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ||
    process.env.CONTACT_GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey =
    process.env.GOOGLE_PRIVATE_KEY?.trim() ||
    process.env.CONTACT_GOOGLE_PRIVATE_KEY?.trim();

  const credentials =
    serviceAccountEmail && privateKey
      ? {
          clientEmail: serviceAccountEmail,
          privateKey: normalizePrivateKey(privateKey),
        }
      : parseJsonCredentials();

  if (!credentials) return undefined;

  return {
    ...credentials,
    spreadsheetId,
    sheetName:
      process.env.GOOGLE_SHEET_NAME?.trim() ||
      process.env.CONTACT_GOOGLE_SHEETS_SHEET_NAME?.trim() ||
      "문의",
  };
}

export function isGoogleSheetsConfigured(): boolean {
  return Boolean(getSheetsConfig());
}

function hasPartialSheetsConfig() {
  return Boolean(
    process.env.CONTACT_GOOGLE_SHEETS_SPREADSHEET_ID ||
      process.env.GOOGLE_SHEET_ID ||
      process.env.CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON ||
      process.env.CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON_BASE64 ||
      process.env.CONTACT_GOOGLE_SERVICE_ACCOUNT_EMAIL ||
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ||
      process.env.CONTACT_GOOGLE_PRIVATE_KEY ||
      process.env.GOOGLE_PRIVATE_KEY,
  );
}

function buildJwt({ clientEmail, privateKey }: ServiceAccountCredentials) {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
  const claimSet = Buffer.from(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: OAUTH_TOKEN_URL,
      exp: now + 3600,
      iat: now,
    }),
  ).toString("base64url");
  const unsigned = `${header}.${claimSet}`;
  const signature = createSign("RSA-SHA256")
    .update(unsigned)
    .sign(privateKey)
    .toString("base64url");
  return `${unsigned}.${signature}`;
}

function createDeadline(): SheetsDeadline {
  const configured = Number(process.env.CONTACT_GOOGLE_SHEETS_TIMEOUT_MS);
  const timeoutMs = Number.isSafeInteger(configured) && configured > 0
    ? Math.min(configured, MAX_SHEETS_TIMEOUT_MS)
    : MAX_SHEETS_TIMEOUT_MS;
  return { signal: AbortSignal.timeout(timeoutMs), expiresAt: performance.now() + timeoutMs };
}

function isRateLimited(status: number) {
  return status === 429;
}

function canRetryRead(status: number) {
  return isRateLimited(status) || status >= 500;
}

async function fetchWithRetry(
  url: string,
  options: RequestInit,
  deadline: SheetsDeadline,
  canRetry: (status: number) => boolean,
) {
  const { signal, expiresAt } = deadline;
  signal.throwIfAborted();
  const request = { ...options, signal, redirect: "error" } as const;
  const response = await fetch(url, request);
  if (!canRetry(response.status)) return response;

  const retryAfter = response.headers.get("Retry-After");
  const serverDelayMs = retryAfter && /^\d+$/.test(retryAfter)
    ? Number(retryAfter) * 1000
    : retryAfter ? Date.parse(retryAfter) - Date.now() : 0;
  const delayMs = Math.max(250 + Math.floor(Math.random() * 250), serverDelayMs || 0);
  if (signal.aborted || performance.now() + delayMs >= expiresAt) return response;
  void response.body?.cancel().catch(() => {});
  try {
    await wait(delayMs, undefined, { signal });
  } catch {
    return response;
  }
  if (signal.aborted || performance.now() >= expiresAt) return response;
  return fetch(url, request);
}

async function getAccessToken(
  credentials: ServiceAccountCredentials,
  deadline: SheetsDeadline,
): Promise<AccessToken | undefined> {
  const credentialsId = createHash("sha256")
    .update(JSON.stringify([credentials.clientEmail, credentials.privateKey]))
    .digest("hex");
  const now = performance.now();
  if (cachedToken?.credentialsId === credentialsId && cachedToken.expiresAt - 60_000 > now) {
    return cachedToken;
  }

  const assertion = buildJwt(credentials);
  const response = await fetchWithRetry(OAUTH_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  }, deadline, canRetryRead);
  if (!response.ok) return undefined;

  const body = await response.json() as { access_token?: unknown; expires_in?: unknown } | null;
  if (typeof body?.access_token !== "string" || !body.access_token) return undefined;
  const lifetime = typeof body.expires_in === "number" && Number.isFinite(body.expires_in)
    ? Math.min(body.expires_in, 3600)
    : 0;
  const token = { value: body.access_token, credentialsId, expiresAt: now + lifetime * 1000 };
  if (token.expiresAt - 60_000 > performance.now()) cachedToken = token;
  return token;
}

function formatKst(date: Date) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function sheetTab(sheetName: string) {
  const escaped = sheetName.replace(/'/g, "''");
  return `'${escaped}'`;
}

export const contactSheetHeaders = [
  "접수시각(ISO)",
  "접수시각(KST)",
  "문의유형",
  "문의유형값",
  "이름",
  "회사/소속",
  "이메일",
  "메시지",
  "유입경로",
] as const;

export function contactSheetRow(
  input: ContactInput,
  topicLabel: string,
  receivedAt: Date,
) {
  return [
    receivedAt.toISOString(),
    formatKst(receivedAt),
    topicLabel,
    input.topic,
    input.name,
    input.company?.trim() || "",
    input.email,
    input.message,
    input.ref?.trim() || "",
  ];
}

async function openContactSheet(config: SheetsConfig, deadline: SheetsDeadline) {
  const accessToken = await getAccessToken(config, deadline);
  if (!accessToken) return undefined;
  const valuesUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(config.spreadsheetId)}/values/`;
  const tab = sheetTab(config.sheetName);
  return async function requestValues(
    range: string,
    suffix: string,
    options: RequestInit,
    canRetry = canRetryRead,
  ) {
    const response = await fetchWithRetry(`${valuesUrl}${encodeURIComponent(`${tab}!${range}`)}${suffix}`, {
      ...options,
      headers: { ...options.headers, Authorization: `Bearer ${accessToken.value}` },
    }, deadline, canRetry);
    if (response.status === 401 && cachedToken === accessToken) cachedToken = undefined;
    return response;
  };
}

const RECEIPT_PATTERN = /^contact\/v1\/([a-f0-9-]{36})\/([a-f0-9]{64})\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z)$/;

async function readStoredAttempt(
  requestValues: NonNullable<Awaited<ReturnType<typeof openContactSheet>>>,
  attempt: ContactSheetAttempt,
): Promise<StoredContactAttempt | undefined> {
  const response = await requestValues("J1:J", "?valueRenderOption=FORMULA", { cache: "no-store" });
  if (!response.ok) throw new Error("Could not read contact attempt receipts");
  const body = await response.json() as { range?: unknown; values?: unknown } | null;
  if (typeof body?.range !== "string" || (body.values !== undefined && !Array.isArray(body.values))) {
    throw new Error("Invalid contact attempt receipt range");
  }
  let receivedAt: string | undefined;
  for (const [index, row] of (body.values ?? []).entries()) {
    if (!Array.isArray(row) || row.length > 1) throw new Error("Invalid contact attempt receipt row");
    const [cell] = row;
    if (cell === undefined || cell === "") continue;
    const receipt = index > 0 && typeof cell === "string" ? RECEIPT_PATTERN.exec(cell) : null;
    if (!receipt || !Number.isFinite(Date.parse(receipt[3]))) throw new Error("Invalid contact attempt receipt");
    const [, key, fingerprint, timestamp] = receipt;
    if (key !== attempt.key) continue;
    if (fingerprint !== attempt.fingerprint) return { conflict: true };
    if (!receivedAt || timestamp < receivedAt) receivedAt = timestamp;
  }
  return receivedAt ? { receivedAt } : undefined;
}

export async function appendContactToGoogleSheet(
  input: ContactInput,
  topicLabel: string,
  receivedAt: Date,
  attempt: ContactSheetAttempt,
): Promise<AppendResult> {
  const config = getSheetsConfig();
  if (!config) {
    return hasPartialSheetsConfig()
      ? { configured: false, ok: false, reason: "config" }
      : { configured: false, ok: true };
  }

  const deadline = createDeadline();
  let requestValues: Awaited<ReturnType<typeof openContactSheet>>;
  try {
    requestValues = await openContactSheet(config, deadline);
  } catch {
    return { configured: true, ok: false, reason: "token" };
  }
  if (!requestValues) {
    return { configured: true, ok: false, reason: "token" };
  }

  try {
    const previous = await readStoredAttempt(requestValues, attempt);
    if (previous) return { previous };
  } catch {
    return { configured: true, ok: false, reason: "lookup" };
  }

  const headerRange = "A1:I1";
  try {
    const response = await requestValues(headerRange, "?valueRenderOption=FORMULA", {
      cache: "no-store",
    });
    if (!response.ok) return { configured: true, ok: false, reason: "header" };
    const body = await response.json() as { values?: unknown[][] } | null;
    const headers = body?.values?.[0];
    if (!Array.isArray(headers) || headers.length !== contactSheetHeaders.length ||
        !contactSheetHeaders.every((expected, index) => headers[index] === expected)) {
      return { configured: true, ok: false, reason: "header" };
    }
  } catch {
    return { configured: true, ok: false, reason: "header" };
  }

  // A1:I1 selects the table. The receipt in J is written with the nine RAW form values.
  const row = contactSheetRow(input, topicLabel, receivedAt);
  const body = JSON.stringify({
    majorDimension: "ROWS",
    values: [[...row, `contact/v1/${attempt.key}/${attempt.fingerprint}/${row[0]}`]],
  });
  if (deadline.signal.aborted || performance.now() >= deadline.expiresAt) {
    return { configured: true, ok: false, reason: "deadline" };
  }

  try {
    const response = await requestValues(headerRange, ":append?valueInputOption=RAW&insertDataOption=INSERT_ROWS", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    }, isRateLimited);
    if (!response.ok) {
      // A timeout response can come from an intermediary after Google handled the append.
      const rejected = response.status >= 400 && response.status < 500 &&
        response.status !== 408 && response.status !== 499;
      return { configured: true, ok: false, reason: rejected ? "rejected" : "unknown" };
    }
    const receipt = await response.json() as {
      spreadsheetId?: unknown;
      updates?: { updatedRows?: unknown; updatedRange?: unknown };
    } | null;
    const updatedRange = receipt?.updates?.updatedRange;
    if (receipt?.spreadsheetId !== config.spreadsheetId || receipt.updates?.updatedRows !== 1 ||
        typeof updatedRange !== "string" || !/(?:^|!)A([2-9]|[1-9]\d+):J\1$/.test(updatedRange)) {
      return { configured: true, ok: false, reason: "unknown" };
    }
    return { configured: true, ok: true, receipt: { updatedRange } };
  } catch {
    return { configured: true, ok: false, reason: "abort" };
  }
}
