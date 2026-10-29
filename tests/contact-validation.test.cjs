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
const valid = () => ({ name: '이름', company: '', email: 'a@example.com', topic: 'other', message: '문의', ref: '' });
const plain = value => JSON.parse(JSON.stringify(value));
const valuesAt = (field, size) => ({ ...valid(), [field]: field === 'email' ? 'a'.repeat(size - 12) + '@example.com' : '가'.repeat(size) });

function apiHarness() {
  let externalCalls = 0;
  const forbidden = () => { externalCalls++; throw Error('External calls forbidden'); };
  const route = load('src/app/api/contact/route.ts', {
    'next/server': { NextResponse: { json: Response.json } },
    '@/lib/contactValidation': validation,
    '@/data/site': { siteConfig: {} },
    '@/lib/contactEmail': { buildAdminEmail: forbidden, buildAutoreplyEmail: forbidden },
    '@/lib/googleSheets': { isGoogleSheetsConfigured: () => false, appendContactToGoogleSheet: forbidden },
  }, { process: { env: {} }, fetch: forbidden, AbortController, setTimeout, clearTimeout });
  let sequence = 0;
  return {
    get externalCalls() { return externalCalls; },
    async submit(payload) {
      return route.POST(new Request('http://unit.invalid/api/contact', {
        method: 'POST', headers: {
          'Content-Type': 'application/json', 'x-forwarded-for': `unit-${sequence++}`,
          'Idempotency-Key': '00000000-0000-4000-8000-000000000001', 'X-Contact-Action': 'submit',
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
