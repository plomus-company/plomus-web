import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { cp, mkdir, mkdtemp, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const port = process.argv[2];
if (!port || !/^\d+$/.test(port) || Number(port) < 1024 || Number(port) > 65535) {
  throw new Error('Expected an unprivileged local E2E port');
}

const env = {
  PATH: process.env.PATH ?? '',
  NODE_ENV: 'production',
  NEXT_TELEMETRY_DISABLED: '1',
  CONTACT_RATE_LIMIT_MAX: '5',
  CONTACT_RATE_LIMIT_WINDOW_MS: '60000',
  CONTACT_TRUST_PROXY: 'true',
  // Metadata stays canonical while requests go to the loopback server.
  NEXT_PUBLIC_SITE_URL: 'https://www.plomus.com',
  NEXT_PUBLIC_CONTACT_EMAIL: 'qa@example.invalid',
};

const tempRoot = path.join(root, '.data');
await mkdir(tempRoot, { recursive: true });
const project = await mkdtemp(path.join(tempRoot, 'e2e-'));
const next = path.join(root, 'node_modules/next/dist/bin/next');
const outboundGuard = path.join(root, 'scripts/e2e-deny-outbound.cjs');
let child;
let stopping = false;
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    stopping = true;
    child?.kill(signal);
  });
}

async function run(args, nodeArgs = []) {
  child = spawn(process.execPath, ['--require', outboundGuard, ...nodeArgs, next, ...args], {
    cwd: project,
    env,
    stdio: 'inherit',
  });
  const [code] = await once(child, 'exit');
  child = undefined;
  return code ?? 1;
}

try {
  // Next discovers dotenv files in the project directory. Stage only build
  // inputs and resolve dependencies from the parent checkout's node_modules.
  const inputs = ['src', 'public', 'next.config.ts', 'postcss.config.mjs', 'package.json', 'tsconfig.json'];
  await Promise.all(inputs.map((input) =>
    cp(path.join(root, input), path.join(project, input), { recursive: true }),
  ));

  if (!stopping) process.exitCode = await run(['build']);
  if (!stopping && process.exitCode === 0) {
    process.exitCode = await run(['start', '--hostname', '127.0.0.1', '-p', port], [
      '--max-old-space-size=512',
    ]);
  }
  if (stopping) process.exitCode = 0;
} finally {
  await rm(project, { recursive: true, force: true });
}
