const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

const source = fs.readFileSync(path.join(__dirname, '../src/lib/googleSheets.ts'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const makeSigningKey = () => crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  publicKeyEncoding: { type: 'spki', format: 'pem' },
});
const signingKey = makeSigningKey();

const headers = [
  '접수시각(ISO)', '접수시각(KST)', '문의유형', '문의유형값', '이름', '회사/소속', '이메일', '메시지', '유입경로',
];
const input = { name: '이름', company: '회사', email: 'a@example.invalid', topic: 'other', message: '문의' };
const receivedAt = new Date('2026-11-30T12:00:00Z');
const attempt = { key: '90b7554a-48f7-4083-a291-c599ae0c09df', fingerprint: 'a'.repeat(64) };
const saved = () => Response.json({
  spreadsheetId: 'mock-sheet', updates: { updatedRows: 1, updatedRange: "'문의'!A2:J2" },
});
const failed = reason => ({ configured: true, ok: false, reason });

function harness({ oauth, header, lookup, append, settings } = {}) {
  const env = {
    GOOGLE_SHEET_ID: 'mock-sheet',
    GOOGLE_SERVICE_ACCOUNT_EMAIL: 'test-account@example.invalid',
    GOOGLE_PRIVATE_KEY: signingKey.privateKey.replace(/\n/g, '\\n'),
    ...settings,
  };
  const calls = { oauth: [], header: [], append: [] };
  const lookups = [];
  const waits = [];
  const deadlines = [];
  let elapsed = 0;
  const mocks = {
    'node:crypto': crypto,
    crypto,
    'node:timers/promises': {
      async setTimeout(delay, _value, { signal }) {
        signal.throwIfAborted();
        waits.push(delay);
        elapsed += delay;
      },
    },
  };
  const exports = {};
  vm.runInNewContext(compiled, {
    exports,
    require(id) {
      if (!Object.hasOwn(mocks, id)) throw Error(`Unexpected dependency: ${id}`);
      return mocks[id];
    },
    process: { env },
    Buffer, URLSearchParams, AbortController, setTimeout, clearTimeout,
    Date: { now: () => receivedAt.getTime() + elapsed, parse: Date.parse },
    performance: { now: () => elapsed },
    AbortSignal: { timeout(duration) {
      const controller = new AbortController();
      deadlines.push({ duration, controller });
      return controller.signal;
    } },
    async fetch(url, options) {
      const endpoint = new URL(url);
      const call = { endpoint, options };
      if (endpoint.hostname === 'oauth2.googleapis.com') {
        calls.oauth.push(call);
        return oauth ? oauth(call, calls.oauth.length) : Response.json({
          access_token: `token-${calls.oauth.length}`, expires_in: 120,
        });
      }
      assert.equal(endpoint.hostname, 'sheets.googleapis.com');
      if (options.method === 'POST') {
        calls.append.push(call);
        return append ? append(call, calls.append.length) : saved();
      }
      if (decodeURIComponent(endpoint.pathname).endsWith('!J1:J')) {
        lookups.push(call);
        return lookup ? lookup(call, lookups.length) : Response.json({ range: "'문의'!J1:J1000" });
      }
      calls.header.push(call);
      return header ? header(call, calls.header.length) : Response.json({ values: [headers] });
    },
  }, { filename: 'googleSheets.ts' });
  return {
    env, calls, waits, deadlines, lookups,
    abort() { deadlines.at(-1).controller.abort(); },
    tick(ms) { elapsed += ms; },
    async submit(payload = input, submission = attempt, time = receivedAt) {
      return JSON.parse(JSON.stringify(await exports.appendContactToGoogleSheet(payload, '기타 문의', time, submission)));
    },
  };
}

test('formula-leading user values are sent literally as RAW', async () => {
  const h = harness();
  for (const prefix of ['=', '+', '-', '@']) {
    const text = `${prefix}literal`;
    const result = await h.submit({ ...input, name: text, company: text, message: text });
    assert.equal(result.ok, true);
    const { endpoint, options } = h.calls.append.at(-1);
    assert.equal(endpoint.searchParams.get('valueInputOption'), 'RAW');
    const { values: [row] } = JSON.parse(options.body);
    assert.deepEqual([row[4], row[5], row[7]], [text, text, text]);
  }
});

test('append anchors table selection at the validated header row', async () => {
  const h = harness({ settings: { GOOGLE_SHEET_NAME: "팀의 '문의'" } });
  assert.equal((await h.submit()).ok, true);
  const { endpoint } = h.calls.append[0];
  assert.equal(decodeURIComponent(endpoint.pathname.split('/values/')[1]), "'팀의 ''문의'''!A1:I1:append");
  assert.equal(endpoint.searchParams.get('insertDataOption'), 'INSERT_ROWS');
});

test('a missing, duplicate or reordered header stops before append', async () => {
  const reordered = [...headers];
  [reordered[4], reordered[5]] = [reordered[5], reordered[4]];
  const duplicate = [...headers];
  duplicate[5] = duplicate[4];
  for (const row of [reordered, duplicate, headers.slice(1), undefined]) {
    const h = harness({
      settings: { GOOGLE_SHEET_NAME: "팀의 '문의'" },
      header: () => Response.json({ values: row && [row] }),
    });
    assert.deepEqual(await h.submit(), failed('header'));
    assert.equal(h.calls.append.length, 0);
    assert.equal(h.calls.header.length, 1);
    const { endpoint, options } = h.calls.header[0];
    assert.equal(decodeURIComponent(endpoint.pathname.split('/values/')[1]), "'팀의 ''문의'''!A1:I1");
    assert.equal(endpoint.searchParams.get('valueRenderOption'), 'FORMULA');
    assert.equal(options.cache, 'no-store');
  }
});

test('OAuth assertion signature and claims match the credentials in use', async () => {
  const h = harness();
  assert.equal((await h.submit()).ok, true);
  const { options } = h.calls.oauth[0];
  assert.equal(options.body.get('grant_type'), 'urn:ietf:params:oauth:grant-type:jwt-bearer');
  const [header, claims, signature] = options.body.get('assertion').split('.');
  assert.deepEqual(JSON.parse(Buffer.from(header, 'base64url')), { alg: 'RS256', typ: 'JWT' });
  assert.deepEqual(JSON.parse(Buffer.from(claims, 'base64url')), {
    iss: h.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: receivedAt.getTime() / 1000,
    exp: receivedAt.getTime() / 1000 + 3600,
  });
  assert.equal(crypto.verify('RSA-SHA256', Buffer.from(`${header}.${claims}`), signingKey.publicKey,
    Buffer.from(signature, 'base64url')), true);
});

test('token cache refreshes at the expiry margin and on same-account key rotation', async () => {
  const h = harness();
  assert.equal((await h.submit()).ok, true);
  h.tick(59_999);
  assert.equal((await h.submit()).ok, true);
  assert.equal(h.calls.oauth.length, 1);
  h.tick(1);
  assert.equal((await h.submit()).ok, true);
  assert.equal(h.calls.oauth.length, 2);

  const rotated = makeSigningKey();
  h.env.GOOGLE_PRIVATE_KEY = rotated.privateKey;
  assert.equal((await h.submit()).ok, true);
  assert.equal(h.calls.oauth.length, 3);
  const assertion = h.calls.oauth.at(-1).options.body.get('assertion');
  const [header, claims, signature] = assertion.split('.');
  assert.equal(crypto.verify('RSA-SHA256', Buffer.from(`${header}.${claims}`), rotated.publicKey,
    Buffer.from(signature, 'base64url')), true);
  assert.equal(h.calls.append.at(-1).options.headers.Authorization, 'Bearer token-3');
});

test('Sheets 401 clears a rejected token so the next request can use fresh credentials', async () => {
  const h = harness({ append: (_call, attempt) => attempt === 1 ? new Response(null, { status: 401 }) : saved() });
  assert.deepEqual(await h.submit(), failed('rejected'));
  assert.equal(h.calls.append.length, 1);
  assert.equal((await h.submit()).ok, true);
  assert.equal(h.calls.oauth.length, 2);
  assert.equal(h.calls.append.at(-1).options.headers.Authorization, 'Bearer token-2');
});

test('certain append rejection and ambiguous append failure have distinct outcomes without a second write', async () => {
  for (const [status, reason] of [[400, 'rejected'], [403, 'rejected'], [404, 'rejected'],
    [408, 'unknown'], [499, 'unknown'], [500, 'unknown'], [503, 'unknown']]) {
    const h = harness({ append: () => new Response(null, { status }) });
    assert.deepEqual(await h.submit(), failed(reason));
    assert.equal(h.calls.append.length, 1);
  }
  const h = harness({ append() { throw new Error('mock network interruption'); } });
  assert.deepEqual(await h.submit(), failed('abort'));
  assert.equal(h.calls.append.length, 1);
});

test('token, header and quota retries share one deadline and 429 append preserves its body', async () => {
  const busy = () => new Response(null, { status: 429, headers: { 'Retry-After': '1' } });
  const h = harness({
    settings: { CONTACT_GOOGLE_SHEETS_TIMEOUT_MS: 'bad-value' },
    oauth: (_call, attempt) => attempt === 1 ? busy() : Response.json({ access_token: 'mock-token', expires_in: 3600 }),
    header: (_call, attempt) => attempt === 1 ? new Response(null, { status: 503 }) : Response.json({ values: [headers] }),
    append: (_call, attempt) => attempt === 1 ? busy() : saved(),
  });
  assert.equal((await h.submit()).ok, true);
  assert.deepEqual(Object.values(h.calls).map(group => group.length), [2, 2, 2]);
  const [oauthDelay, headerDelay, appendDelay] = h.waits;
  assert.equal(oauthDelay, 1000);
  assert.ok(headerDelay >= 250 && headerDelay < 500);
  assert.equal(appendDelay, 1000);
  assert.equal(h.deadlines.length, 1);
  assert.equal(h.deadlines[0].duration, 8000);
  for (const { options } of Object.values(h.calls).flat()) {
    assert.equal(options.signal, h.deadlines[0].controller.signal);
    assert.equal(options.redirect, 'error');
  }
  assert.equal(h.calls.append[0].options.body, h.calls.append[1].options.body);
});

test('429 remains a known rejection when retries are exhausted or Retry-After exceeds the deadline', async () => {
  for (const [retryAfter, appendCalls] of [['1', 2], ['10', 1]]) {
    const h = harness({ append: () => new Response(null, { status: 429, headers: { 'Retry-After': retryAfter } }) });
    assert.deepEqual(await h.submit(), failed('rejected'));
    assert.equal(h.calls.append.length, appendCalls);
  }
});

test('deadline expiry before append is safe to retry; expiry during append remains ambiguous', async () => {
  const before = harness({ header() {
    before.abort();
    return Response.json({ values: [headers] });
  } });
  assert.deepEqual(await before.submit(), failed('deadline'));
  assert.equal(before.calls.append.length, 0);

  const during = harness({ append({ options }) {
    during.abort();
    options.signal.throwIfAborted();
  } });
  assert.deepEqual(await during.submit(), failed('abort'));
  assert.equal(during.calls.append.length, 1);
});

test('a successful HTTP response still requires a valid single-row receipt', async () => {
  for (const receipt of [{ spreadsheetId: 'mock-sheet', updates: { updatedRows: 1, updatedRange: ' ' } },
    { spreadsheetId: 'mock-sheet', updates: { updatedRows: 1, updatedRange: 'A2:I2' } },
    { spreadsheetId: 'other', updates: { updatedRows: 1, updatedRange: 'A2:I2' } },
    { spreadsheetId: 'mock-sheet', updates: { updatedRows: 0, updatedRange: 'A2:I2' } }, null]) {
    const h = harness({ append: () => Response.json(receipt) });
    assert.deepEqual(await h.submit(), failed('unknown'));
    assert.equal(h.calls.append.length, 1);
  }
});

test('a cold Sheets client finds an attempt whose append succeeded before its response was lost', async () => {
  const receiptRows = [];
  const provider = {
    lookup: () => Response.json({ range: "'문의'!J1:J1000", values: receiptRows }),
    append({ options }) {
      const { values: [row] } = JSON.parse(options.body);
      assert.equal(row.length, 10);
      assert.equal(row[0], receivedAt.toISOString());
      assert.equal(row[9], `contact/v1/${attempt.key}/${attempt.fingerprint}/${row[0]}`);
      receiptRows.push([], [], [row[9]]);
      throw new Error('response lost after append');
    },
  };
  const first = harness(provider);
  assert.deepEqual(await first.submit(), failed('abort'));
  assert.equal(first.calls.append.length, 1);

  const restarted = harness(provider);
  const previous = { receivedAt: receivedAt.toISOString() };
  assert.deepEqual(await restarted.submit(input, attempt, new Date('2026-11-30T12:05:00Z')), { previous });
  assert.deepEqual(await restarted.submit(input, { ...attempt, fingerprint: 'b'.repeat(64) }), { previous: { conflict: true } });
  assert.equal(restarted.calls.append.length, 0);
  assert.equal(restarted.calls.header.length, 0);
  assert.equal(restarted.lookups.length, 2);
  assert.equal(restarted.lookups[0].endpoint.searchParams.get('valueRenderOption'), 'FORMULA');
  assert.equal(restarted.lookups[0].options.cache, 'no-store');
});

test('receipt lookup failure or an occupied reserved column never permits append', async () => {
  for (const lookup of [
    () => new Response(null, { status: 403 }),
    () => Response.json({}),
    () => Response.json({ range: "'문의'!J1:J1000", values: [['existing heading']] }),
    () => Response.json({ range: "'문의'!J1:J1000", values: [[], ['existing data']] }),
  ]) {
    const h = harness({ lookup });
    assert.deepEqual(await h.submit(), failed('lookup'));
    assert.equal(h.calls.append.length, 0);
  }
});
