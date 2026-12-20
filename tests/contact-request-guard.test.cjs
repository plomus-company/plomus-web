const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

const source = path.join(__dirname, '../src/lib/contactRequestGuard.ts');
const output = ts.transpileModule(fs.readFileSync(source, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const exportsFromGuard = {};
vm.runInNewContext(output, { exports: exportsFromGuard, require, URL }, { filename: source });
const { contactWebhookUrl, createContactRequestGuard } = exportsFromGuard;

test('an abandoned reservation frees capacity after its own 24-hour limit', () => {
  const day = 24 * 60 * 60 * 1000;
  let now = 0;
  const guard = createContactRequestGuard({}, () => now, { attemptCapacity: 1 });
  const abandoned = guard.begin('first', 'payload', 'submit');
  assert.equal(abandoned.kind, 'new');

  now = day - 1;
  assert.equal(guard.begin('first', 'payload', 'check').kind, 'in_progress');
  assert.equal(guard.begin('second', 'payload', 'submit').kind, 'busy');

  now = day;
  assert.equal(guard.begin('first', 'payload', 'check').kind, 'missing');
  assert.equal(guard.begin('first', 'other payload', 'submit').kind, 'new');
  abandoned.finish('late result');
  assert.equal(guard.begin('first', 'other payload', 'check').kind, 'in_progress');
});

test('the default capacity limits preserve rate buckets and admitted attempts', () => {
  let now = 0;
  const guard = createContactRequestGuard({ CONTACT_RATE_LIMIT_MAX: '1' }, () => now);
  const pending = guard.begin('pending', 'payload', 'submit');
  const completed = guard.begin('completed', 'payload', 'submit');
  assert.equal(pending.kind, 'new');
  assert.equal(completed.kind, 'new');
  completed.finish('saved');

  for (let index = 0; index < 4096; index++) {
    assert.equal(guard.takeRateToken(`client-${index}`), null);
  }
  for (let index = 0; index < 4094; index++) {
    assert.equal(guard.begin(`attempt-${index}`, 'payload', 'submit').kind, 'new');
  }

  now = 30_000;
  assert.equal(guard.takeRateToken('new client'), 30);
  assert.equal(guard.takeRateToken('client-0'), 30);
  assert.equal(guard.begin('new attempt', 'payload', 'submit').kind, 'busy');
  assert.equal(guard.begin('pending', 'payload', 'submit').kind, 'in_progress');
  assert.equal(guard.begin('pending', 'payload', 'check').kind, 'in_progress');
  assert.equal(guard.begin('completed', 'payload', 'check').outcome, 'saved');

  pending.finish('finished after reaching capacity');
  assert.equal(guard.begin('pending', 'payload', 'check').outcome, 'finished after reaching capacity');
  now = 60_000;
  assert.equal(guard.takeRateToken('new client'), null);
});

test('finishing an already released request cannot release its replacement', () => {
  const guard = createContactRequestGuard({}, () => 0, { attemptCapacity: 1 });
  const first = guard.begin('key', 'payload', 'submit');
  first.finish(null);
  assert.equal(guard.begin('key', 'payload', 'check').kind, 'missing');
  const retry = guard.begin('key', 'payload', 'submit');
  assert.equal(retry.kind, 'new');

  first.finish(null);
  assert.equal(guard.begin('key', 'payload', 'check').kind, 'in_progress');
  retry.finish('saved');
  assert.equal(guard.begin('key', 'payload', 'check').outcome, 'saved');
});

test('a repeated finish preserves the first outcome and its original expiry', () => {
  let now = 0;
  const guard = createContactRequestGuard({}, () => now, { attemptCapacity: 2, attemptTtlMs: 10 });
  const first = guard.begin('first', 'payload', 'submit');
  const second = guard.begin('second', 'payload', 'submit');
  now = 5;
  first.finish('first result');
  now = 6;
  second.finish('second result');
  now = 7;
  first.finish('different result');

  assert.equal(guard.begin('first', 'payload', 'check').outcome, 'first result');
  now = 15;
  assert.equal(guard.begin('first', 'payload', 'check').kind, 'missing');
  assert.equal(guard.begin('second', 'payload', 'check').outcome, 'second result');
  now = 16;
  assert.equal(guard.begin('second', 'payload', 'check').kind, 'missing');
});

test('webhook endpoint requires an HTTPS URL with a DNS name and no credentials', () => {
  const endpoint = 'https://webhook.example.invalid:8443/path%20name?kind=contact';
  assert.equal(contactWebhookUrl(endpoint), endpoint);

  const invalidEndpoints = [
    'http://webhook.example.invalid',
    'https:///webhook.example.invalid',
    'https://webhook.example.invalid/path with spaces',
    'https://webhook.example.invalid\n/path',
    'https://webhook.example.invalid\\path',
    'https://recipient@webhook.example.invalid',
    'https://@webhook.example.invalid',
    'https://webhook',
    'https://webhook.localhost.',
    'https://webhook%2elocal',
    'https://webhook.internal',
    'https://webhook.home.arpa',
    'https://255.255.255.255',
    'https://127.0.0.1',
    'https://127.1',
    'https://[::1]',
    'https://[::ffff:c000:201]',
    'https://invalid_label.example.invalid',
  ];
  for (const value of invalidEndpoints) assert.equal(contactWebhookUrl(value), null, value);
});
