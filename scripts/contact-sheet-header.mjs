import { createSign } from "node:crypto";
import fs from "node:fs";

const HEADER_FILE = "templates/google-sheets/contact-inquiries.csv";
const DEFAULT_SHEET_NAME = "문의";
const DEFAULT_ROW_COUNT = 1000;
const args = new Set(process.argv.slice(2));
const shouldApply = args.has("--apply");

function readEnvFile(path = ".env.local") {
  if (!fs.existsSync(path)) return {};
  const values = {};
  for (const rawLine of fs.readFileSync(path, "utf8").split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separatorIndex = line.indexOf("=");
    if (separatorIndex < 0) continue;
    const key = line.slice(0, separatorIndex).trim();
    let value = line.slice(separatorIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    values[key] = value;
  }
  return values;
}

const envFile = readEnvFile();
function pick(key, fallback = "") {
  return process.env[key] || envFile[key] || fallback;
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function normalizePrivateKey(value) {
  return value.replace(/\\n/g, "\n");
}

function parseCsvHeader(file) {
  const header = fs.readFileSync(file, "utf8").split(/\r?\n/)[0]?.trim();
  if (!header) throw new Error(`${file} header is empty.`);
  return header.split(",").map((cell) => cell.trim());
}

function parseJsonCredentials() {
  const rawJson =
    pick("CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON") ||
    (pick("CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON_BASE64")
      ? Buffer.from(
          pick("CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON_BASE64"),
          "base64",
        ).toString("utf8")
      : "");
  if (!rawJson) return null;

  const parsed = JSON.parse(rawJson);
  if (!parsed.client_email || !parsed.private_key) {
    throw new Error("Service account JSON must include client_email and private_key.");
  }

  return {
    clientEmail: parsed.client_email,
    privateKey: normalizePrivateKey(parsed.private_key),
  };
}

function getConfig() {
  const spreadsheetId =
    pick("GOOGLE_SHEET_ID") || pick("CONTACT_GOOGLE_SHEETS_SPREADSHEET_ID");
  const sheetName =
    pick("GOOGLE_SHEET_NAME") ||
    pick("CONTACT_GOOGLE_SHEETS_SHEET_NAME") ||
    DEFAULT_SHEET_NAME;
  const clientEmail =
    pick("GOOGLE_SERVICE_ACCOUNT_EMAIL") ||
    pick("CONTACT_GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const privateKey =
    normalizePrivateKey(
      pick("GOOGLE_PRIVATE_KEY") || pick("CONTACT_GOOGLE_PRIVATE_KEY"),
    );
  const jsonCredentials = clientEmail && privateKey ? null : parseJsonCredentials();

  const resolvedClientEmail = clientEmail || jsonCredentials?.clientEmail;
  const resolvedPrivateKey = privateKey || jsonCredentials?.privateKey;

  if (!spreadsheetId || !resolvedClientEmail || !resolvedPrivateKey) {
    throw new Error(
      "GOOGLE_SHEET_ID and GOOGLE_SERVICE_ACCOUNT_EMAIL/GOOGLE_PRIVATE_KEY are required.",
    );
  }

  return {
    spreadsheetId,
    sheetName,
    clientEmail: resolvedClientEmail,
    privateKey: resolvedPrivateKey,
  };
}

function buildJwt({ clientEmail, privateKey }) {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = [
    base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" })),
    base64Url(
      JSON.stringify({
        iss: clientEmail,
        scope: "https://www.googleapis.com/auth/spreadsheets",
        aud: "https://oauth2.googleapis.com/token",
        exp: now + 3600,
        iat: now,
      }),
    ),
  ].join(".");
  const signature = createSign("RSA-SHA256")
    .update(unsigned)
    .sign(privateKey, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
  return `${unsigned}.${signature}`;
}

async function getAccessToken(config) {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: buildJwt(config),
    }),
  });
  if (!response.ok) {
    throw new Error(`OAuth token request failed: ${response.status}`);
  }
  const body = await response.json();
  if (!body.access_token) throw new Error("OAuth token response has no access_token.");
  return body.access_token;
}

function columnName(index) {
  let n = index + 1;
  let name = "";
  while (n > 0) {
    const remainder = (n - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name;
}

function sheetRange(sheetName, expectedLength) {
  const escaped = sheetName.replace(/'/g, "''");
  return `'${escaped}'!A1:${columnName(expectedLength - 1)}1`;
}

function sameHeader(current, expected) {
  return (
    expected.every((cell, index) => (current[index] ?? "") === cell) &&
    current.length <= expected.length
  );
}

async function sheetsRequest({ spreadsheetId, accessToken, range, method, body }) {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId,
  )}/values/${encodeURIComponent(range)}${
    method === "PUT" ? "?valueInputOption=RAW" : ""
  }`;
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Sheets ${method} ${range} failed: ${response.status} ${detail}`);
  }
  return response.json();
}

async function spreadsheetRequest({ spreadsheetId, accessToken, path = "", method = "GET", body, query = "" }) {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId,
  )}${path}${query}`;
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Spreadsheet ${method} ${path || "/"} failed: ${response.status} ${detail}`);
  }
  return response.json();
}

function findSheet(metadata, sheetName) {
  return metadata.sheets?.find((sheet) => sheet.properties?.title === sheetName) ?? null;
}

async function ensureSheet({ config, accessToken, expectedLength }) {
  const metadata = await spreadsheetRequest({
    spreadsheetId: config.spreadsheetId,
    accessToken,
    query: "?fields=sheets.properties(sheetId,title,gridProperties)",
  });
  const existing = findSheet(metadata, config.sheetName);
  if (existing) return existing.properties;

  if (!shouldApply) {
    throw new Error(`Missing sheet tab: ${config.sheetName}`);
  }

  const firstSheet = metadata.sheets?.[0]?.properties;
  if (firstSheet) {
    await spreadsheetRequest({
      spreadsheetId: config.spreadsheetId,
      accessToken,
      path: ":batchUpdate",
      method: "POST",
      body: {
        requests: [
          {
            updateSheetProperties: {
              properties: {
                sheetId: firstSheet.sheetId,
                title: config.sheetName,
                gridProperties: {
                  rowCount: Math.max(firstSheet.gridProperties?.rowCount ?? 0, DEFAULT_ROW_COUNT),
                  columnCount: Math.max(firstSheet.gridProperties?.columnCount ?? 0, expectedLength),
                  frozenRowCount: 1,
                },
              },
              fields: "title,gridProperties(rowCount,columnCount,frozenRowCount)",
            },
          },
        ],
      },
    });
    console.log(`renamed first sheet to ${config.sheetName}.`);
    return {
      ...firstSheet,
      title: config.sheetName,
      gridProperties: {
        ...(firstSheet.gridProperties ?? {}),
        rowCount: Math.max(firstSheet.gridProperties?.rowCount ?? 0, DEFAULT_ROW_COUNT),
        columnCount: Math.max(firstSheet.gridProperties?.columnCount ?? 0, expectedLength),
        frozenRowCount: 1,
      },
    };
  }

  const created = await spreadsheetRequest({
    spreadsheetId: config.spreadsheetId,
    accessToken,
    path: ":batchUpdate",
    method: "POST",
    body: {
      requests: [
        {
          addSheet: {
            properties: {
              title: config.sheetName,
              gridProperties: {
                rowCount: DEFAULT_ROW_COUNT,
                columnCount: expectedLength,
                frozenRowCount: 1,
              },
            },
          },
        },
      ],
    },
  });
  const added = created.replies?.[0]?.addSheet?.properties;
  if (!added) throw new Error(`Failed to create sheet tab: ${config.sheetName}`);
  console.log(`created sheet ${config.sheetName}.`);
  return added;
}

async function ensureGrid({ config, accessToken, sheet, expectedLength }) {
  const rowCount = sheet.gridProperties?.rowCount ?? 0;
  const columnCount = sheet.gridProperties?.columnCount ?? 0;
  const frozenRowCount = sheet.gridProperties?.frozenRowCount ?? 0;
  if (
    rowCount >= DEFAULT_ROW_COUNT &&
    columnCount >= expectedLength &&
    frozenRowCount >= 1
  ) {
    return;
  }
  if (!shouldApply) {
    console.log(
      `grid diff ${config.sheetName} rows ${rowCount}->${DEFAULT_ROW_COUNT}, columns ${columnCount}->${expectedLength}, frozen rows ${frozenRowCount}->1`,
    );
    process.exitCode = 1;
    return;
  }
  await spreadsheetRequest({
    spreadsheetId: config.spreadsheetId,
    accessToken,
    path: ":batchUpdate",
    method: "POST",
    body: {
      requests: [
        {
          updateSheetProperties: {
            properties: {
              sheetId: sheet.sheetId,
              gridProperties: {
                rowCount: Math.max(rowCount, DEFAULT_ROW_COUNT),
                columnCount: Math.max(columnCount, expectedLength),
                frozenRowCount: 1,
              },
            },
            fields: "gridProperties(rowCount,columnCount,frozenRowCount)",
          },
        },
      ],
    },
  });
  console.log(`updated ${config.sheetName} grid.`);
}

async function main() {
  const config = getConfig();
  const expected = parseCsvHeader(HEADER_FILE);
  const range = sheetRange(config.sheetName, expected.length);
  const accessToken = await getAccessToken(config);
  const sheet = await ensureSheet({ config, accessToken, expectedLength: expected.length });
  await ensureGrid({ config, accessToken, sheet, expectedLength: expected.length });
  const currentResponse = await sheetsRequest({
    spreadsheetId: config.spreadsheetId,
    accessToken,
    range,
    method: "GET",
  });
  const current = currentResponse.values?.[0] ?? [];
  const matched = sameHeader(current, expected);

  console.log(`${matched ? "ok" : "diff"} ${config.sheetName} ${current.length}->${expected.length}`);

  if (!matched && shouldApply) {
    await sheetsRequest({
      spreadsheetId: config.spreadsheetId,
      accessToken,
      range,
      method: "PUT",
      body: { values: [expected] },
    });
    console.log(`applied header update to ${config.sheetName}.`);
  } else if (!matched) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
