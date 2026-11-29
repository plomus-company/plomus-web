const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

function load(file, imports = {}, globals = {}) {
  const source = readFileSync(path.join(__dirname, '..', file), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  vm.runInNewContext(outputText, {
    exports,
    require(id) {
      assert.ok(Object.hasOwn(imports, id), `Unexpected import: ${id}`);
      return imports[id];
    },
    ...globals,
  }, { filename: file });
  return exports;
}

const validation = load('src/lib/contactValidation.ts');
const guard = load('src/lib/contactRequestGuard.ts', {
  'node:crypto': require('node:crypto'),
  'node:net': require('node:net'),
}, { URL, performance });
const key = '90b7554a-48f7-4083-a291-c599ae0c09df';
const input = { name: '이름', email: 'a@example.invalid', topic: 'other', message: '문의' };
const saved = { configured: true, ok: true, receipt: { updatedRange: 'A2:I2' } };
const webhook = 'https://hooks.example.invalid/inquiries';
const email = 'https://api.resend.com/emails';
const mail = () => ({ subject: 'test', text: 'test', html: '<p>test</p>' });

function harness({ env = {}, append = async () => saved, send, renderAdmin = mail } = {}) {
  const calls = [];
  const timers = [];
  let appends = 0;
  const route = load('src/app/api/contact/route.ts', {
    'next/server': { NextResponse: { json: Response.json } },
    '@/lib/contactValidation': validation,
    '@/lib/contactRequestGuard': guard,
    '@/data/site': { siteConfig: { email: 'admin@example.invalid' } },
    '@/lib/contactEmail': { buildAdminEmail: renderAdmin, buildAutoreplyEmail: mail },
    '@/lib/googleSheets': {
      isGoogleSheetsConfigured: () => true,
      appendContactToGoogleSheet(...args) {
        appends++;
        return append(...args);
      },
    },
  }, {
    process: { env: { CONTACT_RATE_LIMIT_MAX: '20', ...env } },
    Headers, AbortController,
    setTimeout(callback, delay) { timers.push({ callback, delay }); },
    clearTimeout() {},
    async fetch(url, options) {
      calls.push({ url, options });
      return send ? send(url, options) : new Response();
    },
  });
  return {
    calls, timers,
    get appends() { return appends; },
    async submit(action = 'submit') {
      const response = await route.POST(new Request('https://unit.invalid/api/contact', {
        method: 'POST',
        headers: { 'Idempotency-Key': key, 'X-Contact-Action': action },
        body: JSON.stringify(input),
      }));
      return { status: response.status, body: await response.json() };
    },
  };
}

test('definite append rejection releases the attempt, with notifications only after confirmed intake', async () => {
  const results = [{ configured: true, ok: false, reason: 'rejected' }, saved];
  const api = harness({ env: { CONTACT_WEBHOOK_URL: webhook }, append: async () => results.shift() });
  const first = await api.submit();
  assert.equal(first.status, 503);
  assert.equal(first.body.accepted, false);
  assert.equal(first.body.delivery, 'not_started');
  assert.deepEqual(first.body.channels, { sheets: 'rejected' });
  assert.equal(api.calls.length, 0);
  assert.equal((await api.submit()).body.accepted, true);
  assert.equal(api.appends, 2);
  assert.equal(api.calls.length, 1);
});

test('ambiguous append outcome is replayed without asserting acceptance or calling notifications', async () => {
  const api = harness({
    env: { CONTACT_WEBHOOK_URL: webhook, CONTACT_RESEND_API_KEY: 'synthetic' },
    append: async () => ({ configured: true, ok: false, reason: 'unknown' }),
  });
  const first = await api.submit();
  assert.equal(first.status, 202);
  assert.equal(first.body.delivery, 'needs_review');
  assert.equal(Object.hasOwn(first.body, 'accepted'), false);
  assert.deepEqual(first.body.channels, { sheets: 'unknown' });
  assert.deepEqual(await api.submit(), first);
  assert.deepEqual(await api.submit('check'), first);
  assert.equal(api.appends, 1);
  assert.equal(api.calls.length, 0);
});

test('invalid webhook timeouts use 8 seconds; valid timeouts are bounded', async () => {
  for (const [value, expected] of [['broken', 8000], ['0', 8000], ['-1', 8000],
    ['0.5', 8000], ['Infinity', 8000], ['300000', 8000], ['250', 250]]) {
    const api = harness({ env: { CONTACT_WEBHOOK_URL: webhook, CONTACT_WEBHOOK_TIMEOUT_MS: value } });
    assert.equal((await api.submit()).status, 200);
    assert.deepEqual(api.timers.map(({ delay }) => delay), [expected], value);
    assert.equal(api.calls[0].options.redirect, 'manual');
  }
});

test('required unsafe webhook config stops intake; optional config is reported without an outbound call', async () => {
  for (const value of ['http://hooks.example.invalid/', 'https://127.0.0.1/',
    'https://[::1]/', 'https://mail.example.internal/', 'https://user@hooks.example.invalid/']) {
    const required = harness({ env: { CONTACT_WEBHOOK_URL: value, CONTACT_WEBHOOK_REQUIRED: 'true' } });
    const stopped = await required.submit();
    assert.equal(stopped.status, 500);
    assert.equal(stopped.body.accepted, false);
    assert.equal(required.appends, 0);
    assert.equal(required.calls.length, 0);

    const optional = harness({ env: { CONTACT_WEBHOOK_URL: value } });
    const kept = await optional.submit();
    assert.equal(kept.status, 200);
    assert.deepEqual(kept.body.channels, { sheets: 'confirmed', webhook: 'not_started' });
    assert.equal(optional.appends, 1);
    assert.equal(optional.calls.length, 0);
  }
});

test('HTTP rejection and ambiguous redirects preserve confirmed intake and distinct delivery states', async () => {
  const api = harness({
    env: { CONTACT_WEBHOOK_URL: webhook, CONTACT_WEBHOOK_REQUIRED: 'true', CONTACT_RESEND_API_KEY: 'synthetic' },
    send(url) {
      if (url === email) return new Response(null, { status: 403 });
      return new Response(null, { status: 302, headers: { Location: 'https://other.example.invalid/' } });
    },
  });
  const first = await api.submit();
  assert.equal(first.status, 202);
  assert.equal(first.body.accepted, true);
  assert.equal(first.body.delivery, 'needs_review');
  assert.deepEqual(first.body.channels, { sheets: 'confirmed', adminEmail: 'rejected', webhook: 'unknown' });
  assert.deepEqual(await api.submit('check'), first);
  assert.equal(api.appends, 1);
  assert.deepEqual(api.calls.map(({ url, options }) => [url, options.redirect]), [[email, 'error'], [webhook, 'manual']]);
});

test('a rendering exception after storage preserves the receipt and replays a completed review', async () => {
  const api = harness({
    env: { CONTACT_RESEND_API_KEY: 'synthetic', CONTACT_RESEND_REQUIRED: 'true', CONTACT_WEBHOOK_URL: webhook },
    renderAdmin() { throw new Error('mock render failure'); },
  });
  const first = await api.submit();
  assert.equal(first.status, 202);
  assert.equal(first.body.accepted, true);
  assert.ok(Number.isFinite(Date.parse(first.body.receivedAt)));
  assert.deepEqual(first.body.channels, { sheets: 'confirmed', adminEmail: 'not_started', webhook: 'confirmed' });
  assert.deepEqual(await api.submit('check'), first);
  assert.equal(api.appends, 1);
  assert.deepEqual(api.calls.map(({ url }) => url), [webhook]);
});

test('autoreply and webhook overlap after admin acceptance and both settle before the response', async () => {
  let finishAutoreply;
  const autoreply = new Promise((resolve) => { finishAutoreply = resolve; });
  const api = harness({
    env: { CONTACT_RESEND_API_KEY: 'synthetic', CONTACT_WEBHOOK_URL: webhook },
    send(_url, { headers }) {
      return headers['Idempotency-Key'] === `contact/autoreply/${key}` ? autoreply : new Response();
    },
  });
  const response = api.submit();
  await new Promise(setImmediate);
  const started = api.calls.map(({ url }) => url);
  finishAutoreply(new Response(null, { status: 503 }));
  const outcome = await response;
  assert.deepEqual(started, [email, email, webhook]);
  assert.equal(outcome.status, 200);
  assert.deepEqual(outcome.body.channels, { sheets: 'confirmed', adminEmail: 'confirmed', autoreply: 'unknown', webhook: 'confirmed' });
});
