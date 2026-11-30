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

type AppendResult =
  | { configured: false; ok: true }
  | { configured: true; ok: true; receipt: { updatedRange: string } }
  | {
      configured: boolean;
      ok: false;
      reason: "config" | "token" | "header" | "deadline" | "rejected" | "unknown" | "abort";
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

export async function appendContactToGoogleSheet(
  input: ContactInput,
  topicLabel: string,
  receivedAt: Date,
): Promise<AppendResult> {
  const config = getSheetsConfig();
  if (!config) {
    return hasPartialSheetsConfig()
      ? { configured: false, ok: false, reason: "config" }
      : { configured: false, ok: true };
  }

  const deadline = createDeadline();
  let accessToken: AccessToken | undefined;
  try {
    accessToken = await getAccessToken(config, deadline);
  } catch {
    return { configured: true, ok: false, reason: "token" };
  }
  if (!accessToken) {
    return { configured: true, ok: false, reason: "token" };
  }

  const valuesUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    config.spreadsheetId,
  )}/values/`;
  const tab = sheetTab(config.sheetName);
  const authorization = { Authorization: `Bearer ${accessToken.value}` };
  const headerRange = encodeURIComponent(`${tab}!A1:I1`);
  try {
    const response = await fetchWithRetry(`${valuesUrl}${headerRange}?valueRenderOption=FORMULA`, {
      headers: authorization,
      cache: "no-store",
    }, deadline, canRetryRead);
    if (response.status === 401 && cachedToken === accessToken) cachedToken = undefined;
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

  // The append range searches for a table. Anchor it at row 1 so a separate table
  // lower in the tab cannot determine where the contact row starts.
  // RAW stores formula-leading text as supplied. USER_ENTERED would parse it.
  const appendUrl = `${valuesUrl}${headerRange}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
  const body = JSON.stringify({
    majorDimension: "ROWS",
    values: [contactSheetRow(input, topicLabel, receivedAt)],
  });
  if (deadline.signal.aborted || performance.now() >= deadline.expiresAt) {
    return { configured: true, ok: false, reason: "deadline" };
  }

  try {
    const response = await fetchWithRetry(appendUrl, {
      method: "POST",
      headers: {
        ...authorization,
        "Content-Type": "application/json",
      },
      body,
    }, deadline, isRateLimited);
    if (response.status === 401 && cachedToken === accessToken) cachedToken = undefined;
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
        typeof updatedRange !== "string" || !updatedRange.trim()) {
      return { configured: true, ok: false, reason: "unknown" };
    }
    return { configured: true, ok: true, receipt: { updatedRange } };
  } catch {
    return { configured: true, ok: false, reason: "abort" };
  }
}
