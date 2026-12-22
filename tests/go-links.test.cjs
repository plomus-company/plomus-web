const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');

function load(relativePath) {
  const output = ts.transpileModule(fs.readFileSync(path.join(root, relativePath), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const moduleExports = {};
  vm.runInNewContext(output, {
    exports: moduleExports, URL, URLSearchParams,
    require(id) { throw Error(`Unexpected dependency: ${id}`); },
  }, { filename: relativePath });
  return moduleExports;
}
const go = load('src/lib/goLinks.ts');
const plain = value => JSON.parse(JSON.stringify(value));

test('allow-listed slugs resolve to exact documented URLs', () => {
  assert.equal(go.resolveGoSlug('kdp-little-fixers'), 'https://www.amazon.com/dp/B0HMK8HD7D');
  assert.equal(go.resolveGoSlug('line-dubu-cat'), 'https://line.me/S/sticker/37065860');
  assert.equal(go.resolveGoSlug('resin-checklist'), 'https://payhip.com/b/GZ1Kx');
  assert.equal(go.resolveGoSlug('spotify'), 'https://open.spotify.com/artist/6WwIHqURWvEgrxURFS4uTa');
  assert.equal(go.resolveGoSlug('album-a-presave'), 'https://distrokid.com/hyperfollow/plomus/quiet-windows-piano-evenings');
  assert.equal(go.resolveGoSlug('album-b-presave'), 'https://distrokid.com/hyperfollow/plomus/neon-overdrive-funk-house--synthwave');
  assert.equal(go.resolveGoSlug('new-release'), 'https://open.spotify.com/album/3qR7pUofI3hvMU3Fce62dw');
  assert.equal(go.resolveGoSlug('letters-apple-music'), 'https://music.apple.com/us/album/letters-by-the-water-ep/6824894391');
  assert.equal(go.resolveGoSlug('letters-deezer'), 'https://www.deezer.com/album/1126151802');
  assert.equal(go.resolveGoSlug('resin-postprocess'), 'https://payhip.com/b/XYya6');
  assert.equal(go.resolveGoSlug('skill-spec-first'), 'https://payhip.com/b/YBo7K');
  assert.equal(go.resolveGoSlug('skill-ui-design-kr'), 'https://payhip.com/b/TvHeV');
  assert.equal(go.resolveGoSlug('skill-code-review-kr'), 'https://payhip.com/b/8MO4k');
  assert.equal(go.resolveGoSlug('skill-digital-launch'), 'https://payhip.com/b/97VtD');
  assert.equal(Object.keys(go.goLinks).length, 20);
  for (const url of Object.values(go.goLinks)) assert.match(url, /^https:\/\/[a-z0-9.-]+\//);
});

test('new-release slug reads the single newRelease entry and keeps the artist slug separate', () => {
  assert.deepEqual(plain(go.newRelease), {
    title: 'Neon Overdrive: Funk, House & Synthwave', workId: null, releaseDate: '2026-11-06', url: 'https://open.spotify.com/album/3qR7pUofI3hvMU3Fce62dw',
  });
  assert.equal(go.resolveGoSlug('new-release'), go.newRelease.url);
  // The existing "Spotify에서 PLOMUS 듣기" button keeps the artist page.
  assert.equal(go.resolveGoSlug('spotify'), 'https://open.spotify.com/artist/6WwIHqURWvEgrxURFS4uTa');
  // Hub default: no campaign for the new release, work_id P6-0006; incoming UTM passes through.
  assert.equal(go.goHref('new-release', {}), '/go/new-release?utm_source=hub&utm_medium=bio&utm_content=P6-0006');
  assert.equal(
    go.goHref('new-release', { utm_source: 'x', utm_medium: 'bio', utm_campaign: 'hub', utm_content: 'P6-0009' }),
    '/go/new-release?utm_source=x&utm_medium=bio&utm_campaign=hub&utm_content=P6-0009',
  );
});

test('unknown or prototype slugs do not resolve', () => {
  for (const slug of ['unknown', 'VzfuS', 'dECb7', '__proto__', 'constructor', 'toString', 'https://evil.example', '']) {
    assert.equal(go.resolveGoSlug(slug), null, slug);
  }
});

test('goHref forwards incoming UTM and defaults to hub/bio', () => {
  assert.equal(go.goHref('deezer', {}), '/go/deezer?utm_source=hub&utm_medium=bio&utm_content=P6-0006');
  assert.equal(
    go.goHref('deezer', { utm_source: 'instagram', utm_medium: 'bio', utm_campaign: 'hub', utm_content: 'P6-0101' }),
    '/go/deezer?utm_source=instagram&utm_medium=bio&utm_campaign=hub&utm_content=P6-0101',
  );
});

test('hub default adds the mapped campaign and P6-0006; incoming UTM is never overwritten', () => {
  assert.equal(go.hubWorkId, 'P6-0006');
  assert.equal(
    go.goHref('resin-logbook', {}),
    '/go/resin-logbook?utm_source=hub&utm_medium=bio&utm_campaign=resin-logbook&utm_content=P6-0006',
  );
  assert.equal(
    go.goHref('resin-checklist', {}),
    '/go/resin-checklist?utm_source=hub&utm_medium=bio&utm_campaign=resin-checklist&utm_content=P6-0006',
  );
  assert.equal(
    go.goHref('kdp-little-fixers', {}),
    '/go/kdp-little-fixers?utm_source=hub&utm_medium=bio&utm_campaign=little-fixers&utm_content=P6-0006',
  );
  assert.equal(
    go.goHref('line-stickers', {}),
    '/go/line-stickers?utm_source=hub&utm_medium=bio&utm_campaign=line-stickers&utm_content=P6-0006',
  );
  // Buttons not in the rule table get no campaign.
  for (const slug of ['new-release', 'skill-spec-first', 'skill-ui-design-kr', 'skill-code-review-kr', 'skill-digital-launch', 'album-a-presave', 'album-b-presave', 'spotify', 'letters-apple-music', 'letters-deezer', 'line-emoji', 'line-dubu-cat', 'deezer', 'payhip-store', 'webtoon-hogu-escape']) {
    assert.equal(go.goHref(slug, {}), `/go/${slug}?utm_source=hub&utm_medium=bio&utm_content=P6-0006`, slug);
  }
  // Incoming UTM (X / YouTube profile links) passes through untouched, even for mapped buttons.
  assert.equal(
    go.goHref('resin-logbook', { utm_source: 'x', utm_medium: 'bio', utm_campaign: 'hub', utm_content: 'P6-0009' }),
    '/go/resin-logbook?utm_source=x&utm_medium=bio&utm_campaign=hub&utm_content=P6-0009',
  );
  assert.equal(
    go.goHref('line-stickers', { utm_source: 'youtube', utm_medium: 'bio', utm_campaign: 'hub', utm_content: 'P6-0010' }),
    '/go/line-stickers?utm_source=youtube&utm_medium=bio&utm_campaign=hub&utm_content=P6-0010',
  );
  // Incoming source without campaign/content gets neither added.
  assert.equal(go.goHref('resin-checklist', { utm_source: 'x', utm_medium: 'bio' }), '/go/resin-checklist?utm_source=x&utm_medium=bio');
});

test('pickUtm drops non tag-like values', () => {
  assert.deepEqual(plain(go.pickUtm({ utm_source: 'a@b.com', utm_medium: ['bio', 'x'], utm_campaign: 'x'.repeat(65), other: 'y' })), { utm_medium: 'bio' });
});

test('click log keeps only slug, UTM, referer origin and time', () => {
  const entry = go.buildClickLog({
    slug: 'deezer',
    searchParams: new URLSearchParams('utm_source=x&utm_medium=bio&utm_campaign=hub&email=a@b.com'),
    referer: 'https://www.instagram.com/some/path?user=kim',
    now: new Date('2026-10-20T05:00:00Z'),
  });
  assert.deepEqual(plain(entry), {
    event: 'go_click', slug: 'deezer', utm_source: 'x', utm_medium: 'bio', utm_campaign: 'hub',
    utm_content: null, referer: 'https://www.instagram.com', ts: '2026-10-20T05:00:00.000Z',
  });
  assert.equal(go.refererOrigin('javascript:alert(1)'), null);
  assert.equal(go.refererOrigin('not a url'), null);
  assert.equal(go.refererOrigin(null), null);
});
