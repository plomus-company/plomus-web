const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const { renderToStaticMarkup } = require('react-dom/server');
const ts = require('typescript');

const src = path.resolve(__dirname, '../src');

function loadSearchModules(env = {}, fixtures = {}) {
  const modules = new Map(Object.entries(fixtures));

  function load(relativePath) {
    if (modules.has(relativePath)) return modules.get(relativePath);
    const sourcePath = path.join(src, relativePath);
    const source = fs.readFileSync(sourcePath, 'utf8');
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        jsx: ts.JsxEmit.ReactJSX,
      },
    });
    const exports = {};
    vm.runInNewContext(outputText, {
      exports,
      process: { env },
      Response,
      URL,
      require(id) {
        if (id === 'react/jsx-runtime') return require(id);
        if (id.startsWith('@/')) return load(`${id.slice(2)}.ts`);
        throw new Error(`Unexpected dependency: ${id}`);
      },
    }, { filename: sourcePath });
    modules.set(relativePath, exports);
    return exports;
  }

  return load;
}

test('sitemap normalizes calendar months and omits invalid modification dates', () => {
  const load = loadSearchModules({}, {
    'data/insights.ts': {
      insights: [
        { href: '/insights/month', publishedAt: '2026-1' },
        { href: '/insights/leap-day', publishedAt: '2024-02-29' },
        { href: '/insights/bad-review-date', reviewedAt: '2026-02-30', publishedAt: '2026-02' },
        { href: '/insights/non-leap', publishedAt: '2026-02-29' },
        { href: '/insights/bad-format', publishedAt: '2026/01/01' },
        { href: '/insights/bad-month', publishedAt: '2026-13' },
        { href: '/insights/empty', publishedAt: '' },
      ],
    },
  });
  const builder = load('app/sitemap.ts').default;
  const urls = new Map(builder().map(({ url, lastModified }) => [new URL(url).pathname, lastModified]));

  assert.equal(urls.get('/insights/month').toISOString(), '2025-12-31T15:00:00.000Z');
  assert.equal(urls.get('/insights/leap-day').toISOString(), '2024-02-28T15:00:00.000Z');
  assert.equal(urls.get('/insights/bad-review-date').toISOString(), '2026-01-31T15:00:00.000Z');
  assert.equal(urls.get('/insights/non-leap'), undefined);
  assert.equal(urls.get('/insights/bad-format'), undefined);
  assert.equal(urls.get('/insights/bad-month'), undefined);
  assert.equal(urls.get('/insights/empty'), undefined);
});

test('sitemap lists the expected indexable pages once and leaves public noindex pages out', async () => {
  const load = loadSearchModules();
  const sitemap = load('app/sitemap.ts').default();
  const paths = Array.from(sitemap, ({ url }) => new URL(url).pathname);

  assert.deepEqual(paths.sort(), [
    '/', '/about', '/contact', '/insights', '/insights/3d-printing',
    '/insights/digital-content', '/insights/si-3d-synergy', '/links', '/portfolio',
    '/privacy', '/products', '/products/commerce', '/products/decisioning',
    '/products/labs', '/services', '/services/commerce',
    '/services/decisioning', '/terms',
  ]);
  assert.ok(sitemap.every(({ url }) => new URL(url).origin === 'https://www.plomus.com'));

  const robots = await load('app/robots.txt/route.ts').GET().text();
  assert.match(robots, /^Disallow: \/api\/$/m);
  assert.doesNotMatch(robots, /^Disallow: \/(?:demos|notice)\b/m);

  const llms = await load('app/llms.txt/route.ts').GET().text();
  assert.doesNotMatch(llms, /\/(?:demos\/|notice\/pacpik-games\b)/);
  assert.doesNotMatch(llms, /(?:legal-quote|linkstand|matching|newunivers-creator-os)\.plomus\.com/);
});

test('portfolio data and llms.txt carry no business closed in 2026-12', async () => {
  const load = loadSearchModules();
  const { portfolioServices, openPortfolioServices } = load('data/portfolio.ts');
  const llms = await load('app/llms.txt/route.ts').GET().text();
  const text = `${JSON.stringify(portfolioServices)}\n${llms}`;

  for (const closed of [
    '등기견적', '링크스탠드', 'Plomus Matching',
    'legal-quote', 'linkstand', 'matching.plomus.com',
  ]) {
    assert.ok(!text.includes(closed), `closed business still listed: ${closed}`);
  }
  assert.ok(openPortfolioServices.length > 0);
});

test('search surfaces use the same configured origin without URL paths or fragments', async () => {
  const origin = 'https://example.test:8443';
  const load = loadSearchModules({ NEXT_PUBLIC_SITE_URL: `${origin}/preview?mode=1#top` });
  const { siteConfig, absoluteUrl } = load('data/site.ts');
  const { createPageMetadata } = load('lib/metadata.ts');
  const sitemap = load('app/sitemap.ts').default();
  const robots = await load('app/robots.txt/route.ts').GET().text();
  const llms = await load('app/llms.txt/route.ts').GET().text();

  assert.equal(siteConfig.url, origin);
  assert.equal(sitemap[0].url, origin);
  const contactUrl = sitemap.find(({ url }) => url.endsWith('/contact')).url;
  assert.equal(contactUrl, absoluteUrl('/contact'));
  assert.equal(createPageMetadata({ title: 'Contact', description: 'Contact', path: '/contact' }).openGraph.url, contactUrl);
  assert.ok(robots.split('\n').includes(`Sitemap: ${origin}/sitemap.xml`));
  assert.ok(llms.split('\n').includes(`Official site: ${origin}`));
  assert.ok(llms.split('\n').includes(`- Contact: ${origin}/contact`));
  assert.equal(loadSearchModules({ NEXT_PUBLIC_SITE_URL: 'example.test:8443' })('data/site.ts').siteConfig.url, origin);
  assert.equal(loadSearchModules({ NEXT_PUBLIC_SITE_URL: 'ftp://example.test' })('data/site.ts').siteConfig.url, 'https://www.plomus.com');
});

test('robots verification settings cannot introduce extra directives', async () => {
  const load = loadSearchModules({ DAUM_WEBMASTER_TOOL_TOKEN: 'example-token\r\nDisallow: /products/' });
  const robots = await load('app/robots.txt/route.ts').GET().text();
  assert.doesNotMatch(robots, /^Disallow: \/products\/$/m);

  const singleLine = loadSearchModules({ DAUM_WEBMASTER_TOOL_TOKEN: 'example-token' });
  assert.match(await singleLine('app/robots.txt/route.ts').GET().text(), /^#DaumWebMasterTool:example-token$/m);
});

test('JSON-LD round-trips text that looks like an HTML script boundary', () => {
  const { JsonLd } = loadSearchModules()('lib/jsonLd.tsx');
  const data = { name: '</ScRiPt><script>structured-data-sentinel</script>' };
  const html = renderToStaticMarkup(JsonLd({ data }));

  assert.equal((html.match(/<script\b/gi) ?? []).length, 1);
  assert.equal((html.match(/<\/script>/gi) ?? []).length, 1);
  assert.deepEqual(JSON.parse(html.match(/>([^<]*)<\/script>/)[1]), data);
});
