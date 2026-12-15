const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');

// Execute actual TS modules with explicit leaf dependencies; no server or network.
function load(relativePath, imports = {}, globals = {}) {
  const output = ts.transpileModule(fs.readFileSync(path.join(root, relativePath), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const moduleExports = {};
  vm.runInNewContext(output, {
    exports: moduleExports,
    require(id) {
      if (Object.hasOwn(imports, id)) return imports[id];
      throw Error(`Unexpected dependency: ${id}`);
    },
    ...globals,
  }, { filename: relativePath });
  return moduleExports;
}
const validation = load('src/lib/contactValidation.ts');
const requestGuard = load('src/lib/contactRequestGuard.ts', {
  'node:crypto': require('node:crypto'), 'node:net': require('node:net'),
}, { performance, URL });
const valid = () => ({ name: '이름', company: '', email: 'a@example.com', topic: 'other', message: '문의', ref: '' });
const plain = value => JSON.parse(JSON.stringify(value));
const valuesAt = (field, size) => ({ ...valid(), [field]: field === 'email' ? 'a'.repeat(size - 12) + '@example.com' : '가'.repeat(size) });
const requestKey = '90b7554a-48f7-4083-a291-c599ae0c09df';
const saved = { configured: true, ok: true, receipt: { updatedRange: 'A2:I2' } };

function pendingResult() {
  let resolve;
  const promise = new Promise(complete => { resolve = complete; });
  return { promise, resolve };
}

function apiHarness({ env = {}, append, send, clock = () => 0 } = {}) {
  let externalCalls = 0;
  const forbidden = () => { externalCalls++; throw Error('External calls forbidden'); };
  const mail = () => ({ subject: 'test notification', html: '<p>test</p>', text: 'test' });
  const route = load('src/app/api/contact/route.ts', {
    'next/server': { NextResponse: { json: Response.json } },
    '@/lib/contactValidation': validation,
    '@/lib/contactRequestGuard': { ...requestGuard,
      createContactRequestGuard: env => requestGuard.createContactRequestGuard(env, clock) },
    '@/data/site': { siteConfig: { email: 'admin@example.invalid' } },
    '@/lib/contactEmail': { buildAdminEmail: mail, buildAutoreplyEmail: mail },
    '@/lib/googleSheets': { isGoogleSheetsConfigured: () => Boolean(append), appendContactToGoogleSheet: append ?? forbidden },
  }, { process: { env }, fetch: send ?? forbidden, Headers, AbortController, setTimeout, clearTimeout });
  let sequence = 0;
  return {
    get externalCalls() { return externalCalls; },
    async submit(payload, headers = {}) {
      return route.POST(new Request('http://unit.invalid/api/contact', {
        method: 'POST', headers: {
          'Content-Type': 'application/json', 'x-forwarded-for': `192.0.2.${++sequence}`,
          'Idempotency-Key': requestKey, 'X-Contact-Action': 'submit', ...headers,
        }, body: JSON.stringify(payload),
      }));
    },
  };
}

for (const [field, limit] of Object.entries({ name: 120, company: 200, email: 254, message: 10000 })) {
  test(`${field}: exact limit accepted; limit+1 maps to field error and agrees with API`, async () => {
    const api = apiHarness();
    assert.deepEqual(plain(validation.getContactFieldErrors(valuesAt(field, limit))), {});
    const exact = await api.submit(valuesAt(field, limit));
    assert.equal(exact.status, 503); // Passed validation; deliberately no provider configuration.
    assert.equal((await exact.json()).delivery, 'not_started');
    const errors = plain(validation.getContactFieldErrors(valuesAt(field, limit + 1)));
    assert.deepEqual(Object.keys(errors), [field]);
    assert.match(errors[field], new RegExp(`${limit}자 이하`));
    const over = await api.submit(valuesAt(field, limit + 1));
    assert.equal(over.status, 400);
    assert.equal((await over.json()).accepted, false);
    assert.equal(api.externalCalls, 0);
  });
}

test('trim, optional company, UTF-16 units and email/blank recovery match server validation', async () => {
  const api = apiHarness();
  const padded = { ...valid(), name: '  ' + '😀'.repeat(60) + '  ', company: '  ' };
  assert.deepEqual(plain(validation.getContactFieldErrors(padded)), {});
  assert.equal((await api.submit(padded)).status, 503);
  assert.deepEqual(Object.keys(validation.getContactFieldErrors({ ...padded, name: '😀'.repeat(61) })), ['name']);
  const errors = plain(validation.getContactFieldErrors({ ...valid(), name: '  ', email: 'a@b', message: '\n ' }));
  assert.deepEqual(Object.keys(errors), ['name', 'email', 'message']);
  assert.match(errors.email, /example@company.com/);
  assert.deepEqual(plain(validation.getContactFieldErrors(valid())), {});
  assert.equal(api.externalCalls, 0);
});

test('rate limiting uses verified deployment headers and canonical IPs', () => {
  const { contactClientKey } = requestGuard;
  const headers = new Headers({
    'x-vercel-forwarded-for': '::FFFF:192.0.2.8',
    'x-forwarded-for': '203.0.113.8, 10.42.0.1',
    'x-real-ip': '198.51.100.8',
  });
  assert.equal(contactClientKey(headers, {}), 'unknown');
  assert.equal(contactClientKey(headers, { VERCEL: '1' }), '192.0.2.8');
  assert.equal(contactClientKey(headers, { CONTACT_TRUST_PROXY: 'true' }), '203.0.113.8');
  headers.set('x-vercel-forwarded-for', 'invalid, 192.0.2.8');
  assert.equal(contactClientKey(headers, { VERCEL: '1' }), 'unknown');
  assert.equal(contactClientKey(new Headers({ 'x-vercel-forwarded-for': '2001:0DB8:0:0:0:0:0:0008' }), { VERCEL: '1' }), '2001:db8::8');
});

test('rate limiting returns Retry-After, ignores untrusted spoofed IPs, and resets on time', async () => {
  let now = 0;
  const api = apiHarness({ env: { CONTACT_RATE_LIMIT_MAX: '1', CONTACT_RATE_LIMIT_WINDOW_MS: '2500' }, clock: () => now });
  assert.equal((await api.submit(valid())).status, 503);
  const limited = await api.submit(valid());
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('Retry-After'), '3');
  assert.equal(limited.headers.get('Cache-Control'), 'no-store');
  now = 2500;
  assert.equal((await api.submit(valid())).status, 503);
  assert.equal(api.externalCalls, 0);
});

test('rate and idempotency storage remain bounded and do not evict active protection', () => {
  let now = 0;
  const guard = requestGuard.createContactRequestGuard({ CONTACT_RATE_LIMIT_MAX: '-1', CONTACT_RATE_LIMIT_WINDOW_MS: 'NaN' },
    () => now, { bucketCapacity: 1, attemptCapacity: 1, attemptTtlMs: 10 });
  for (let count = 0; count < 5; count++) assert.equal(guard.takeRateToken('client'), null);
  assert.equal(guard.takeRateToken('new client'), 60);
  assert.equal(guard.takeRateToken('client'), 60);
  now = 60_000;
  assert.equal(guard.takeRateToken('new client'), null);

  const attempt = guard.begin('key', 'fingerprint', 'submit');
  assert.equal(attempt.kind, 'new');
  now += 20;
  assert.equal(guard.begin('new key', 'fingerprint', 'submit').kind, 'busy');
  assert.equal(guard.begin('key', 'fingerprint', 'submit').kind, 'in_progress');
  attempt.finish('saved');
  assert.equal(guard.begin('new key', 'fingerprint', 'submit').kind, 'busy');
  assert.equal(guard.begin('key', 'fingerprint', 'submit').outcome, 'saved');
  now += 10;
  assert.equal(guard.begin('key', 'fingerprint', 'check').kind, 'missing');
  assert.equal(guard.begin('new key', 'fingerprint', 'submit').kind, 'new');
});

test('concurrent and completed requests share an idempotency key without repeating delivery', async () => {
  const notifications = [];
  let appends = 0;
  const appendStarted = pendingResult();
  const appendResult = pendingResult();
  const api = apiHarness({
    env: { CONTACT_RESEND_API_KEY: 'synthetic', CONTACT_WEBHOOK_URL: 'https://unit.invalid/webhook' },
    append() { appends++; appendStarted.resolve(); return appendResult.promise; },
    async send(url, { headers }) { notifications.push([url, headers['Idempotency-Key']]); return new Response(); },
  });
  const payload = { ...valid(), message: '첫 줄\n다음 줄' };
  const first = api.submit(payload);
  await appendStarted.promise;

  const duplicate = await api.submit({ ...payload, name: ' 이름 ', company: undefined, message: '첫 줄\r\n다음 줄' },
    { 'Idempotency-Key': requestKey.toUpperCase() });
  assert.equal(duplicate.status, 202);
  assert.equal(duplicate.headers.get('Retry-After'), '1');
  assert.equal((await duplicate.json()).code, 'contact_in_progress');
  const conflict = await api.submit({ ...payload, message: '다른 내용' });
  assert.equal(conflict.status, 409);
  assert.equal((await conflict.json()).code, 'idempotency_conflict');
  assert.equal(appends, 1);
  assert.equal(notifications.length, 0);

  appendResult.resolve(saved);
  const original = await first;
  assert.equal(original.status, 200);
  const originalBody = await original.json();
  assert.deepEqual(originalBody.channels, { sheets: 'confirmed', adminEmail: 'confirmed', autoreply: 'confirmed', webhook: 'confirmed' });
  for (const action of ['submit', 'check']) {
    const replay = await api.submit(payload, { 'X-Contact-Action': action });
    assert.equal(replay.status, 200);
    assert.equal(replay.headers.get('Cache-Control'), 'no-store');
    assert.deepEqual(await replay.json(), originalBody);
  }
  assert.equal(appends, 1);
  assert.deepEqual(notifications, [
    ['https://api.resend.com/emails', `contact/admin/${requestKey}`],
    ['https://api.resend.com/emails', `contact/autoreply/${requestKey}`],
    ['https://unit.invalid/webhook', `contact/webhook/${requestKey}`],
  ]);
});

test('an uncertain Sheet append stays reserved while an OAuth failure can be retried safely', async () => {
  const outcomes = [
    { configured: true, ok: false, reason: 'token' },
    { configured: true, ok: false, reason: 'abort' },
  ];
  let appends = 0;
  const api = apiHarness({ append: async () => { appends++; return outcomes.shift(); } });
  const missing = await api.submit(valid(), { 'X-Contact-Action': 'check' });
  assert.equal(missing.status, 202);
  assert.equal((await missing.json()).code, 'manual_review');
  assert.equal(appends, 0);

  const preEffect = await api.submit(valid());
  assert.equal(preEffect.status, 503);
  assert.equal((await preEffect.json()).delivery, 'not_started');
  const uncertain = await api.submit(valid());
  assert.equal(uncertain.status, 202);
  const result = await uncertain.json();
  assert.equal(result.code, 'sheets_status_unknown');
  assert.equal(Object.hasOwn(result, 'accepted'), false);
  assert.deepEqual(await (await api.submit(valid())).json(), result);
  assert.equal(appends, 2);
});

test('a required notification failure preserves confirmed intake and is not retried on replay', async () => {
  let appends = 0;
  let sends = 0;
  const api = apiHarness({
    env: { CONTACT_RESEND_API_KEY: 'synthetic', CONTACT_RESEND_REQUIRED: 'true' },
    append: async () => { appends++; return saved; },
    send: async () => { sends++; return new Response(null, { status: 502 }); },
  });
  const original = await api.submit(valid());
  assert.equal(original.status, 202);
  const result = await original.json();
  assert.equal(result.accepted, true);
  assert.equal(result.delivery, 'needs_review');
  assert.deepEqual(result.channels, { sheets: 'confirmed', adminEmail: 'unknown' });
  assert.deepEqual(await (await api.submit(valid())).json(), result);
  assert.equal(appends, 1);
  assert.equal(sends, 1);
});

test('focus helper selects first invalid field in UI order, skips unavailable targets', () => {
  const focused = [];
  const form = { elements: { namedItem: name => name === 'name' ? null : { focus: () => focused.push(name) } } };
  validation.focusFirstContactError(form, { email: '오류', name: '오류', company: '오류' });
  assert.deepEqual(focused, ['company']);
  validation.focusFirstContactError(form, {});
  assert.deepEqual(focused, ['company']);
});

// Mock hook/element harness: exercises the real submit and focus wiring, not a DOM,
// browser scheduler, native constraint validation, keyboard or screen reader test.
function formHarness(responseBody = { ok: true, accepted: true, delivery: 'complete', channels: { sheets: 'confirmed' } }, responseStatus = 200, responseGate) {
  const slots = [], requests = [], focused = [];
  let cursor = 0, effects = [], tree, resetCount = 0;
  const form = { values: valid(), elements: { namedItem: name => ({ focus() {
    const control = elements().find(element => element.props?.name === name);
    assert.equal(control.props['aria-invalid'], true);
    assert.ok(elements().some(element => element.props?.id === `contact-${name}-error`));
    focused.push(name);
  } }) }, reset() { resetCount++; } };
  const react = {
    useState(initial) {
      const i = cursor++;
      if (!slots[i]) slots[i] = { value: initial };
      return [slots[i].value, value => { slots[i].value = typeof value === 'function' ? value(slots[i].value) : value; }];
    },
    useRef(initial) {
      const i = cursor++;
      if (!slots[i]) slots[i] = { current: initial };
      return slots[i];
    },
    useEffect(callback, deps) {
      const i = cursor++, old = slots[i];
      if (!old || deps.some((value, index) => !Object.is(value, old[index]))) effects.push(callback);
      slots[i] = deps;
    },
  };
  const component = load('src/app/contact/ContactForm.tsx', {
    react, 'react/jsx-runtime': require('react/jsx-runtime'),
    'next/navigation': { useSearchParams: () => new URLSearchParams() },
    '@/components/ui/Button': { Button: 'mock-button' },
    '@/lib/contactValidation': validation,
  }, {
    FormData: class { constructor(form) { this.form = form; } entries() { return Object.entries(this.form.values)[Symbol.iterator](); } },
    crypto: webcrypto, window: { confirm: () => false },
    fetch: async (url, options) => {
      assert.equal(url, '/api/contact'); requests.push(JSON.parse(options.body));
      if (responseGate) await responseGate;
      return new Response(JSON.stringify(responseBody), { status: responseStatus });
    },
  });
  function elements(node = tree) {
    if (Array.isArray(node)) return node.flatMap(element => elements(element));
    if (!node || typeof node !== 'object') return [];
    return [node, ...(node.props?.children === undefined ? [] : elements(node.props.children))];
  }
  function render() {
    cursor = 0; effects = []; tree = component.ContactForm();
    tree.props.ref.current = form;
    for (const effect of effects) effect();
  }
  render();
  return {
    form, requests, focused, elements,
    beginSubmit() { const pending = tree.props.onSubmit({ preventDefault() {}, currentTarget: form }); render(); return pending.then(render); },
    get resetCount() { return resetCount; },
    async submit() { await tree.props.onSubmit({ preventDefault() {}, currentTarget: form }); render(); },
    edit(field, value) { form.values[field] = value; tree.props.onChange({ target: { name: field } }); render(); },
  };
}

test('actual form rejects oversize without request, links errors before mocked focus, and recovers', async () => {
  const h = formHarness();
  h.form.values = { ...valid(), name: '가'.repeat(121), email: 'a'.repeat(243) + '@example.com' };
  await h.submit();
  assert.equal(h.requests.length, 0);
  assert.equal(h.resetCount, 0);
  assert.deepEqual(h.focused, ['name']);
  const email = h.elements().find(element => element.props?.name === 'email');
  assert.equal(email.props['aria-describedby'], 'contact-email-hint contact-email-error');
  h.edit('name', '수정한 이름');
  assert.equal(h.elements().find(element => element.props?.name === 'name').props['aria-invalid'], false);
  assert.deepEqual(h.focused, ['name']); // Editing does not steal focus.
  h.edit('email', 'a@example.com');
  await h.submit();
  assert.equal(h.requests.length, 1);
  assert.equal(h.resetCount, 1);
  assert.deepEqual(h.focused, ['name']);
  assert.equal(h.elements().some(element => /-error$/.test(element.props?.id || '')), false);
});

test('form preserves content, trims/normalizes before limits, and accepts exact message boundary', async () => {
  const h = formHarness();
  const message = 'x'.repeat(9998) + '\r\n' + 'x'; // Canonical LF payload is exactly 10000.
  h.form.values = { ...valid(), name: '  ' + '가'.repeat(120) + '  ', message };
  await h.submit();
  assert.equal(h.requests.length, 1);
  assert.equal(h.requests[0].name.length, 120);
  assert.equal(h.requests[0].message.length, 10000);
  assert.equal(h.form.values.message, message); // No truncation while validating.
});

test('pending changed-content guard and local recheck keep their no-resend contract', async () => {
  const h = formHarness({ accepted: true, channels: { sheets: 'confirmed' }, message: '확인 필요' }, 202);
  await h.submit();
  assert.equal(h.requests.length, 1);
  h.edit('message', 'x'.repeat(10001));
  await h.submit();
  assert.equal(h.requests.length, 1);
  assert.equal(h.focused.length, 0); // Existing uncertain attempt guard wins before new validation.
  h.edit('message', '문의');
  await h.submit();
  assert.equal(h.requests.length, 1);
  assert.equal(h.resetCount, 0);
});

for (const status of [200, 503, 202]) {
  test(`in-flight submit locks the draft, prevents duplicate sends and unlocks after ${status}`, async () => {
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    const body = status === 200
      ? { ok: true, accepted: true, delivery: 'complete', channels: { sheets: 'confirmed' } }
      : status === 503
        ? { ok: false, accepted: false, delivery: 'not_started', message: 'unavailable' }
        : { ok: false, delivery: 'needs_review', message: 'uncertain' };
    const h = formHarness(body, status, gate);
    const pending = h.beginSubmit();
    const fields = h.elements().find(element => element.type === 'fieldset');
    assert.equal(fields?.props.disabled, true, 'all draft inputs must be locked until the response settles');
    for (const name of ['name', 'company', 'email', 'topic', 'message']) {
      const contains = node => node && typeof node === 'object' && (node.props?.name === name ||
        (Array.isArray(node) ? node.some(contains) : contains(node.props?.children)));
      assert.ok(contains(fields), `${name} is inside the disabled fieldset`);
    }
    await h.submit();
    assert.equal(h.requests.length, 1);
    release();
    await pending;
    assert.equal(h.elements().find(element => element.type === 'fieldset').props.disabled, false);
    assert.equal(h.resetCount, status === 200 ? 1 : 0);
    if (status !== 200) {
      assert.equal(h.form.values.message, '문의');
      await h.submit();
      assert.equal(h.requests.length, status === 503 ? 2 : 1);
    }
  });
}

test('network rejection unlocks inputs, preserves the draft and keeps retries local', async () => {
  let reject;
  const gate = new Promise((_, fail) => { reject = fail; });
  const h = formHarness(undefined, undefined, gate);
  const pending = h.beginSubmit();
  assert.equal(h.elements().find(element => element.type === 'fieldset').props.disabled, true);
  reject(new Error('Synthetic network failure'));
  await pending;
  assert.equal(h.elements().find(element => element.type === 'fieldset').props.disabled, false);
  assert.equal(h.form.values.message, '문의');
  assert.equal(h.resetCount, 0);
  await h.submit();
  assert.equal(h.requests.length, 1);
});
