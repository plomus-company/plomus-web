// /go/[slug] click-tracking redirects for the /links hub.
//
// Destinations come ONLY from this allow-list (no open redirect). Every URL
// below is a verified public store or artist page, never constructed.

// New-release card at the top of /links. Swap the release here ONLY: the card
// text and the stable /go/new-release slug both read from this one entry.
// Album title, artist and release date verified on Spotify and Deezer on 2026-12-22.
export const newRelease = {
  title: "Neon Overdrive: Funk, House & Synthwave",
  workId: null,
  releaseDate: "2026-11-06",
  url: "https://open.spotify.com/album/3qR7pUofI3hvMU3Fce62dw",
} as const;

export const goLinks = {
  // Current new release (see newRelease above; stable slug for swapping)
  "new-release": newRelease.url,
  // Payhip 레진 출력 기록장 US$2.99
  "resin-logbook": "https://payhip.com/b/YhSPC",
  // Payhip 무료 레진 출력 사전 점검표
  "resin-checklist": "https://payhip.com/b/GZ1Kx",
  // Payhip 후처리 체크리스트 US$3.99; public product verified 2026-10-29.
  "resin-postprocess": "https://payhip.com/b/XYya6",
  // Payhip Claude 스킬 4종 (public store verified 2026-12-15)
  "skill-spec-first": "https://payhip.com/b/YBo7K",
  "skill-ui-design-kr": "https://payhip.com/b/TvHeV",
  "skill-code-review-kr": "https://payhip.com/b/8MO4k",
  "skill-digital-launch": "https://payhip.com/b/97VtD",
  // DistroKid HyperFollow 앨범 링크 (발매 완료)
  "album-a-presave": "https://distrokid.com/hyperfollow/plomus/quiet-windows-piano-evenings",
  "album-b-presave": "https://distrokid.com/hyperfollow/plomus/neon-overdrive-funk-house--synthwave",
  // Amazon KDP Little Fixers series page
  "kdp-little-fixers": "https://www.amazon.com/dp/B0HMK8HD7D",
  // LINE
  "line-stickers": "https://store.line.me/stickershop/author/6584850/ko",
  "line-emoji": "https://store.line.me/emojishop/author/12802706/ko",
  "line-dubu-cat": "https://line.me/S/sticker/37065860",
  // Spotify artist PLOMUS
  spotify: "https://open.spotify.com/artist/6WwIHqURWvEgrxURFS4uTa",
  // Letters by the Water (PLOMUS, released 2026-10-21, 4 tracks). Official store
  // URLs verified 2026-10-28: Apple Music (iTunes API + page, artist PLOMUS) and
  // Deezer album 1126151802 (Deezer API + page, label/artist PLOMUS).
  // Spotify intentionally omitted: album URL not verified.
  "letters-apple-music": "https://music.apple.com/us/album/letters-by-the-water-ep/6824894391",
  "letters-deezer": "https://www.deezer.com/album/1126151802",
  // Deezer artist PLOMUS
  deezer: "https://www.deezer.com/artist/421403982",
  // Payhip store
  "payhip-store": "https://payhip.com/PlomusCreatorUtilityHub",
  // WEBTOON CANVAS Hogu Escape, 18+. 어린이 그림책과 한 목록에 두지 않도록 /links에는 싣지 않는다.
  "webtoon-hogu-escape": "https://www.webtoons.com/en/canvas/hogu-escape/list?title_no=1172921",
} as const satisfies Record<string, string>;

export type GoSlug = keyof typeof goLinks;

export function resolveGoSlug(slug: string): string | null {
  return Object.hasOwn(goLinks, slug) ? goLinks[slug as GoSlug] : null;
}

export const utmKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

type UtmKey = (typeof utmKeys)[number];
export type Utm = Partial<Record<UtmKey, string>>;

// Accept only short tag-like values (letters, digits, dot, underscore,
// hyphen). Anything else (emails, free text, long strings) is dropped.
const utmValue = /^[A-Za-z0-9._-]{1,64}$/;

type ParamSource =
  | URLSearchParams
  | Record<string, string | string[] | undefined>;

function readParam(source: ParamSource, key: string): string | undefined {
  const raw =
    source instanceof URLSearchParams ? source.get(key) ?? undefined : source[key];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value !== undefined && utmValue.test(value) ? value : undefined;
}

export function pickUtm(source: ParamSource): Utm {
  const utm: Utm = {};
  for (const key of utmKeys) {
    const value = readParam(source, key);
    if (value) utm[key] = value;
  }
  return utm;
}

// utm_content value shared by every /links hub button.
export const hubWorkId = "P6-0006";

// Per-button utm_campaign for hub clicks. Buttons not listed get no campaign.
export const hubCampaigns: Partial<Record<GoSlug, string>> = {
  "resin-logbook": "resin-logbook",
  "resin-checklist": "resin-checklist",
  "kdp-little-fixers": "little-fixers",
  "line-stickers": "line-stickers",
};

// /links buttons: forward incoming UTM untouched; without an incoming source the
// click is tagged as an internal hub click (utm_source=hub&
// utm_medium=bio, plus the button's campaign and hubWorkId).
export function goHref(slug: GoSlug, incoming: Utm): string {
  const utm: Utm = incoming.utm_source
    ? incoming
    : {
        utm_source: "hub",
        utm_medium: "bio",
        utm_campaign: Object.hasOwn(hubCampaigns, slug) ? hubCampaigns[slug] : undefined,
        utm_content: hubWorkId,
      };
  const query = new URLSearchParams();
  for (const key of utmKeys) {
    const value = utm[key];
    if (value) query.set(key, value);
  }
  const qs = query.toString();
  return `/go/${slug}${qs ? `?${qs}` : ""}`;
}

const maxRefererLength = 4096;
// Allow a full DNS name, a trailing dot, the scheme, and a port.
const maxRefererOriginLength = 270;
const refererControls = /[\p{Cc}\p{Zl}\p{Zp}]/u;

// Referer is reduced to its origin so paths and queries never reach the log.
export function refererOrigin(referer: string | null): string | null {
  if (!referer || referer.length > maxRefererLength || refererControls.test(referer)) return null;
  try {
    const url = new URL(referer);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    const origin = url.origin;
    return origin.length <= maxRefererOriginLength ? origin : null;
  } catch {
    return null;
  }
}

export function buildClickLog(input: {
  slug: string;
  searchParams: URLSearchParams;
  referer: string | null;
  now: Date;
}) {
  const utm = pickUtm(input.searchParams);
  return {
    event: "go_click",
    slug: input.slug,
    utm_source: utm.utm_source ?? null,
    utm_medium: utm.utm_medium ?? null,
    utm_campaign: utm.utm_campaign ?? null,
    utm_content: utm.utm_content ?? null,
    referer: refererOrigin(input.referer),
    ts: input.now.toISOString(),
  };
}
