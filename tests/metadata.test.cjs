const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

const src = path.resolve(__dirname, '../src');

function loadMetadata(env = {}) {
  function load(relativePath) {
    const sourcePath = path.join(src, relativePath);
    const { outputText } = ts.transpileModule(fs.readFileSync(sourcePath, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    });
    const exports = {};
    vm.runInNewContext(outputText, {
      exports,
      process: { env },
      URL,
      require(id) {
        if (id === '@/data/site') return site;
        throw new Error(`Unexpected dependency: ${id}`);
      },
    }, { filename: sourcePath });
    return exports;
  }

  const site = load('data/site.ts');
  const { createPageMetadata } = load('lib/metadata.ts');
  return { createPageMetadata, siteConfig: site.siteConfig };
}

const { createPageMetadata, siteConfig } = loadMetadata();
const input = { title: '회사 소개', description: '회사 소개 페이지입니다.', path: '/about' };

test('an existing brand is not repeated by the title template or lost on social cards', () => {
  for (const title of ['플로머스 소개', '회사 소개 · 플로머스', '회사 소개 (플로머스)']) {
    const metadata = createPageMetadata({ ...input, title });

    assert.equal(metadata.title.absolute, title);
    assert.equal(metadata.openGraph.title, title);
    assert.equal(metadata.twitter.title, title);
  }
});

test('ordinary titles append the brand consistently across HTML and social metadata', () => {
  const metadata = createPageMetadata(input);
  const title = '회사 소개 · 플로머스';

  assert.equal(metadata.title.absolute, title);
  assert.equal(metadata.openGraph.title, title);
  assert.equal(metadata.twitter.title, title);
});

test('a brand substring inside another word is not treated as the brand', () => {
  const title = '플로머스랩 소개';
  const metadata = createPageMetadata({ ...input, title });
  const expected = '플로머스랩 소개 · 플로머스';

  assert.equal(metadata.openGraph.title, expected);
  assert.equal(metadata.twitter.title, expected);
  assert.equal(metadata.title.absolute, expected);
});

test('canonical and og:url share one normalized URL on the configured origin', () => {
  const origin = 'https://example.test:8443';
  const { createPageMetadata } = loadMetadata({ NEXT_PUBLIC_SITE_URL: `${origin}/preview` });
  const cases = [
    ['insights/topic', '/insights/topic'],
    ['/insights/topic?utm_source=example', '/insights/topic'],
    ['/insights/topic#top', '/insights/topic'],
    ['/insights/topic/', '/insights/topic'],
    ['./insights//topic/', '/insights/topic'],
    [`${origin}/insights/topic/?view=1#top`, '/insights/topic'],
    ['//example.test:8443/insights/topic/', '/insights/topic'],
    ['/insights/%EA%B0%80%2F%23/', '/insights/%EA%B0%80%2F%23'],
    ['/?view=1#top', '/'],
  ];

  for (const [path, expected] of cases) {
    const metadata = createPageMetadata({ ...input, path });
    assert.equal(metadata.alternates.canonical, `${origin}${expected}`, path);
    assert.equal(metadata.openGraph.url, `${origin}${expected}`, path);
  }
});

test('foreign, unsupported, and unparseable URLs do not emit canonical or og:url', () => {
  for (const path of ['https://elsewhere.test/about', '//elsewhere.test/about', 'mailto:test@example.test', 'https://[broken']) {
    const metadata = createPageMetadata({ ...input, path });

    assert.equal(metadata.alternates.canonical, null, path);
    assert.equal(metadata.openGraph.url, undefined, path);
  }
});

test('noindex pages keep the documented nofollow policy and sharing identity', () => {
  const metadata = createPageMetadata({ ...input, path: '/demos/startup-hub', noIndex: true });

  assert.deepEqual({ ...metadata.robots }, { index: false, follow: false });
  assert.equal(new URL(metadata.alternates.canonical, siteConfig.url).href, `${siteConfig.url}/demos/startup-hub`);
  assert.equal(metadata.openGraph.url, `${siteConfig.url}/demos/startup-hub`);
});

test('indexable pages keep the Googlebot preview directives', () => {
  const { robots } = createPageMetadata(input);

  assert.equal(robots.index, true);
  assert.equal(robots.follow, true);
  assert.deepEqual({ ...robots.googleBot }, {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  });
});

test('article dates accept existing month inputs, calendar dates and ISO timestamps', () => {
  const cases = [
    ['2026-05', '2026-05-18', '2026-05-01', '2026-05-18'],
    ['2024-2-29', '2024-02-29', '2024-02-29', '2024-02-29'],
    ['2026-05-01T09:00:00+09:00', '2026-05-01T00:00:00Z', '2026-05-01T09:00:00+09:00', '2026-05-01T00:00:00Z'],
    ['2026-05-01T09:00:00.123400', '2026-05-01T00:00:00.1234Z', '2026-05-01T09:00:00.123400', '2026-05-01T00:00:00.1234Z'],
  ];

  for (const [publishedTime, modifiedTime, published, modified] of cases) {
    const { openGraph } = createPageMetadata({ ...input, type: 'article', publishedTime, modifiedTime });

    assert.equal(openGraph.type, 'article');
    assert.equal(openGraph.publishedTime, published);
    assert.equal(openGraph.modifiedTime, modified);
  }
});

test('invalid article dates are omitted independently', () => {
  for (const invalid of ['not a date', '2026/05/01', '2026-13', '2026-02-29', '2026-02-30T09:00:00+09:00', '2026-05-01T25:00:00Z']) {
    const { openGraph } = createPageMetadata({
      ...input, type: 'article', publishedTime: invalid, modifiedTime: invalid,
    });

    assert.equal(openGraph.publishedTime, undefined, invalid);
    assert.equal(openGraph.modifiedTime, undefined, invalid);
  }

  const { openGraph } = createPageMetadata({ ...input, type: 'article', modifiedTime: '2026-05-18' });
  assert.equal(openGraph.publishedTime, undefined);
  assert.equal(openGraph.modifiedTime, '2026-05-18');
});

test('article modifications before publication are omitted using Korean time for calendar dates', () => {
  const { openGraph } = createPageMetadata({
    ...input, type: 'article', publishedTime: '2026-05', modifiedTime: '2026-04-30T14:59:59Z',
  });

  assert.equal(openGraph.modifiedTime, undefined);
  assert.equal(openGraph.publishedTime, '2026-05-01');

  const { openGraph: fractional } = createPageMetadata({
    ...input, type: 'article', publishedTime: '2026-05-01T00:00:00.1235Z', modifiedTime: '2026-05-01T00:00:00.1234Z',
  });
  assert.equal(fractional.modifiedTime, undefined);
});

test('website metadata does not emit article timestamps', () => {
  const { openGraph } = createPageMetadata({ ...input, publishedTime: '2026-05-01', modifiedTime: '2026-05-18' });

  assert.equal(openGraph.type, 'website');
  assert.equal(openGraph.publishedTime, undefined);
  assert.equal(openGraph.modifiedTime, undefined);
});

test('blank descriptions use the site description across HTML and social metadata', () => {
  for (const description of ['', ' \n\t ']) {
    const metadata = createPageMetadata({ ...input, description });

    assert.equal(metadata.description, siteConfig.description);
    assert.equal(metadata.openGraph.description, siteConfig.description);
    assert.equal(metadata.twitter.description, siteConfig.description);
  }
});

test('website and article metadata keep supplied text and the shared social image', () => {
  const image = `${siteConfig.url}/opengraph-image`;

  for (const type of ['website', 'article']) {
    const metadata = createPageMetadata({ ...input, type });

    assert.equal(metadata.description, input.description);
    assert.equal(metadata.openGraph.description, input.description);
    assert.equal(metadata.twitter.description, input.description);
    assert.deepEqual(Array.from(metadata.openGraph.images, (entry) => ({ ...entry })), [{
      url: image, width: 1200, height: 630, alt: '플로머스 — 디지털 채널 자립을 지원합니다',
    }]);
    assert.deepEqual(Array.from(metadata.twitter.images), [image]);
  }
});
