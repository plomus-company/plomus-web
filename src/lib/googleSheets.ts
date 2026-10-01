import { createSign } from "crypto";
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
      reason: "config" | "token" | "status" | "abort";
    };

let cachedToken: { accessToken: string; expiresAt: number } | null = null;

function base64Url(input: string) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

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
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }),
  );
  const unsigned = `${header}.${claimSet}`;
  const signature = createSign("RSA-SHA256")
    .update(unsigned)
    .sign(privateKey, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
  return `${unsigned}.${signature}`;
}

async function getAccessToken(
  credentials: ServiceAccountCredentials,
): Promise<string | undefined> {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt - 60_000 > now) {
    return cachedToken.accessToken;
  }

  const assertion = buildJwt(credentials);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion,
      }),
      signal: controller.signal,
    });
    if (!response.ok) return undefined;
    const body = (await response.json()) as { access_token?: string; expires_in?: number };
    if (!body.access_token) return undefined;
    cachedToken = { accessToken: body.access_token, expiresAt: now + (body.expires_in ?? 3600) * 1000 };
    return body.access_token;
  } finally {
    clearTimeout(timer);
  }
}

function formatKst(date: Date) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function sheetRange(sheetName: string) {
  const escaped = sheetName.replace(/'/g, "''");
  return `'${escaped}'!A:I`;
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

  let accessToken: string | undefined;
  try {
    accessToken = await getAccessToken(config);
  } catch {
    return { configured: true, ok: false, reason: "token" };
  }
  if (!accessToken) {
    return { configured: true, ok: false, reason: "token" };
  }

  const controller = new AbortController();
  const timeoutMs = Number(
    process.env.CONTACT_GOOGLE_SHEETS_TIMEOUT_MS ?? "8000",
  );
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const range = encodeURIComponent(sheetRange(config.sheetName));
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      config.spreadsheetId,
    )}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        majorDimension: "ROWS",
        values: [contactSheetRow(input, topicLabel, receivedAt)],
      }),
      signal: controller.signal,
    });

    if (!response.ok) return { configured: true, ok: false, reason: "status" };
    const body = await response.json() as { spreadsheetId?: unknown; updates?: { updatedRows?: unknown; updatedRange?: unknown } };
    if (body.spreadsheetId !== config.spreadsheetId || body.updates?.updatedRows !== 1 ||
        typeof body.updates.updatedRange !== "string" || !body.updates.updatedRange) {
      return { configured: true, ok: false, reason: "status" };
    }
    return { configured: true, ok: true, receipt: { updatedRange: body.updates.updatedRange } };
  } catch {
    return { configured: true, ok: false, reason: "abort" };
  } finally {
    clearTimeout(timer);
  }
}
