const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

function load(relativePath, imports = {}, globals = {}) {
  const source = fs.readFileSync(path.join(__dirname, '..', relativePath), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  vm.runInNewContext(outputText, {
    exports, URL, URLSearchParams, Response, ...globals,
    require(id) {
      if (Object.hasOwn(imports, id)) return imports[id];
      throw Error(`Unexpected dependency: ${id}`);
    },
  }, { filename: relativePath });
  return exports;
}

const go = load('src/lib/goLinks.ts');

function routeWithLog() {
  const logs = [];
  const route = load('src/app/go/[slug]/route.ts', { '@/lib/goLinks': go }, {
    console: { log: line => logs.push(line) },
  });
  return { route, logs };
}

function context(slug) {
  return { params: Promise.resolve({ slug }) };
}

test('referer origin drops controls, oversized inputs, and oversized origins', () => {
  for (const referer of [
    'https://examp\tle.invalid/path',
    'https://example.invalid/path\u2028extra',
    'https://example.invalid/' + 'a'.repeat(4096),
    'https://' + 'a'.repeat(300) + '.invalid/',
  ]) {
    assert.equal(go.refererOrigin(referer), null);
  }
  assert.equal(go.refererOrigin('https://example.invalid:8443/path?private=value'),
    'https://example.invalid:8443');
});

test('GET emits one JSON line with a referer origin and supported UTM tags', async () => {
  const { route, logs } = routeWithLog();
  const content = 'P6-0006.'.padEnd(64, 'x');
  const request = new Request(
    `https://unit.invalid/go/deezer?utm_source=hub&utm_medium=bio%0A&utm_campaign=${'x'.repeat(65)}&utm_content=${content}&extra=private`,
    { headers: { referer: 'https://example.invalid:8443/path?private=value' } },
  );
  const response = await route.GET(request, context('deezer'));
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), go.goLinks.deezer);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.equal(logs.length, 1);
  assert.equal(logs[0].split(/\r|\n|\u2028|\u2029/).length, 1);
  const { ts, ...entry } = JSON.parse(logs[0]);
  assert.equal(new Date(ts).toISOString(), ts);
  assert.deepEqual(entry, {
    event: 'go_click', slug: 'deezer', utm_source: 'hub', utm_medium: null,
    utm_campaign: null, utm_content: content, referer: 'https://example.invalid:8443',
  });
});

test('HEAD and requests outside the allowlist do not count as clicks', async () => {
  const { route, logs } = routeWithLog();
  const head = await route.HEAD(new Request('https://unit.invalid/go/deezer', { method: 'HEAD' }),
    context('deezer'));
  assert.equal(head.status, 302);
  assert.equal(head.headers.get('location'), go.goLinks.deezer);
  assert.equal(head.body, null);
  for (const method of ['GET', 'HEAD']) {
    const missing = await route[method](new Request('https://unit.invalid/go/constructor', { method }),
      context('constructor'));
    assert.equal(missing.status, 404);
    assert.equal(missing.headers.has('location'), false);
    assert.equal(missing.headers.get('x-robots-tag'), 'noindex, nofollow');
  }
  assert.deepEqual(logs, []);
});
