import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const port = process.argv[2];
if (!port || !/^\d+$/.test(port) || Number(port) < 1024 || Number(port) > 65535) {
  throw new Error('Expected an unprivileged local E2E port');
}
// Fail closed instead of allowing Next to discover real credentials in dotenv files.
if (readdirSync(root).some((file) => /^\.env(?:\.|$)/.test(file))) {
  throw new Error('Run E2E in a clean copy without .env files');
}
const env = {
  PATH: process.env.PATH ?? '',
  NODE_ENV: 'production',
  NEXT_TELEMETRY_DISABLED: '1',
  NODE_OPTIONS: `--max-old-space-size=512 --require=${path.join(root, 'scripts/e2e-deny-outbound.cjs')}`,
  CONTACT_RATE_LIMIT_MAX: '5',
  CONTACT_RATE_LIMIT_WINDOW_MS: '60000',
  // Metadata stays canonical; browser/API transport still uses loopback only.
  NEXT_PUBLIC_SITE_URL: 'https://www.plomus.com',
  NEXT_PUBLIC_CONTACT_EMAIL: 'qa@example.invalid',
};
// Explicit blanks also take precedence if Next's env-file behavior changes.
for (const name of [
  'GOOGLE_SHEET_ID', 'GOOGLE_SHEET_NAME', 'GOOGLE_SERVICE_ACCOUNT_EMAIL', 'GOOGLE_PRIVATE_KEY',
  'CONTACT_GOOGLE_SHEETS_SPREADSHEET_ID', 'CONTACT_GOOGLE_SHEETS_SHEET_NAME',
  'CONTACT_GOOGLE_SERVICE_ACCOUNT_EMAIL', 'CONTACT_GOOGLE_PRIVATE_KEY',
  'CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON', 'CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON_BASE64',
  'CONTACT_GOOGLE_SHEETS_REQUIRED', 'CONTACT_GOOGLE_SHEETS_TIMEOUT_MS',
  'CONTACT_RESEND_API_KEY', 'CONTACT_RESEND_FROM', 'CONTACT_RESEND_TO',
  'CONTACT_RESEND_REQUIRED', 'CONTACT_RESEND_AUTOREPLY_DISABLED',
  'CONTACT_WEBHOOK_URL', 'CONTACT_WEBHOOK_BEARER_TOKEN',
  'CONTACT_WEBHOOK_REQUIRED', 'CONTACT_WEBHOOK_TIMEOUT_MS',
]) env[name] = '';
const child = spawn(process.execPath, [path.join(root, 'node_modules/next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '-p', port], {
  cwd: root, env, stdio: 'inherit',
});
for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => child.kill(signal));
child.on('error', (error) => { console.error(error.message); process.exitCode = 1; });
child.on('exit', (code) => { process.exitCode = code ?? 1; });
