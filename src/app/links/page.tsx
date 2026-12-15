import type { Metadata } from "next";
import Image from "next/image";
import { absoluteUrl, siteConfig } from "@/data/site";
import { type GoSlug, goHref, newRelease, pickUtm } from "@/lib/goLinks";

const title = "PLoMUS 플로머스";
const tagline = "AI로 만드는 캐릭터·음악·그림책 스튜디오";
// Meta description: DRAFT for CEO review (promo-plan-v2 개발 봇 항목). Based on
// the P6 [제안] copy in promo2/P6-audit-1020.md §3-3 plus the music buttons;
// it names only what this page links to. Not approved yet.
const description =
  "Spotify·Apple Music 음악, Claude 스킬 4종, 레진 출력 기록장·무료 점검표, Little Fixers 그림책 14권, LINE 스티커 — PLoMUS 공식 링크 모음";
const ogImage = absoluteUrl("/links/plomus-avatar.png");

export const metadata: Metadata = {
  title: { absolute: `${title} | Links` },
  description,
  alternates: { canonical: "/links" },
  openGraph: {
    type: "website",
    url: absoluteUrl("/links"),
    siteName: siteConfig.name,
    title,
    description,
    locale: "ko_KR",
    images: [{ url: ogImage, width: 1080, height: 1080, alt: title }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [ogImage],
  },
};

// Order matters: rendered top to bottom. promo-strategy-1021 §3 order, but
// LINE moved above KDP during LINE week-1 promo (10/20 request). Music block
// (album A/B pre-save + Spotify artist) stays together (promo-plan-v2-1020).
// Store buttons go through /go/<slug> (click log + 302); destinations live in
// the allow-list in src/lib/goLinks.ts.
type HubLink =
  | { label: string; note?: string; slug: GoSlug; adult?: boolean }
  | { label: string; note?: string; href: string };

const links: readonly HubLink[] = [
  { label: "PLoMUS 스펙 퍼스트 (Claude 스킬 · 무료)", note: "Payhip · SKILL.md 한국어", slug: "skill-spec-first" },
  { label: "PLoMUS UI 디자인 KR (Claude 스킬 · 무료)", note: "Payhip · SKILL.md 한국어", slug: "skill-ui-design-kr" },
  { label: "PLoMUS 코드리뷰 KR $9.99", note: "Payhip · Claude SKILL.md 한국어", slug: "skill-code-review-kr" },
  { label: "PLoMUS 디지털 상품 기획·출시 점검 $9.99", note: "Payhip · Claude SKILL.md 한국어판+영어판", slug: "skill-digital-launch" },
  { label: "레진 출력 기록장 $2.99", note: "Payhip · A4 PDF 84회분", slug: "resin-logbook" },
  { label: "Quiet Windows: Piano Evenings 듣기", note: "PLOMUS 정규 앨범 · 발매 완료", slug: "album-a-presave" },
  { label: "Neon Overdrive: Funk, House & Synthwave 듣기", note: "PLOMUS 정규 앨범 · 발매 완료", slug: "album-b-presave" },
  { label: "Spotify에서 PLOMUS 듣기", note: "Spotify 아티스트 페이지", slug: "spotify" },
  { label: "Letters by the Water 듣기 · Apple Music", note: "PLOMUS · 2026.10.21 발매 · 4곡", slug: "letters-apple-music" },
  { label: "Letters by the Water 듣기 · Deezer", note: "PLOMUS · 2026.10.21 발매 · 4곡", slug: "letters-deezer" },
  { label: "LINE 스티커·이모지 전체 보기", note: "Plomus Company · 스티커·이모지 통합 목록", slug: "line-stickers" },
  { label: "LINE 스티커·이모지 작가 페이지", note: "위 링크와 같은 통합 상품 목록", slug: "line-emoji" },
  { label: "LINE 스티커", slug: "line-dubu-cat" }, // 두부냥 (Dubu Cat - Everyday Korea)
  { label: "Little Fixers 그림책 14권", note: "Amazon 시리즈 페이지 · 전자책·종이책", slug: "kdp-little-fixers" },
  { label: "무료 레진 출력 사전 점검표", note: "Payhip · 무료", slug: "resin-checklist" },
  { label: "레진 후처리 체크리스트 $3.99", note: "Payhip · 한국어 A4 PDF 6쪽", slug: "resin-postprocess" },
  { label: "PLOMUS 음악 듣기", note: "Deezer", slug: "deezer" },
  { label: "Payhip 상점 전체", note: "PLoMUS Creator Utility Hub", slug: "payhip-store" },
  { label: "WEBTOON Hogu Escape", note: "영어 CANVAS · 50화 완결 · 성인 작품", slug: "webtoon-hogu-escape", adult: true },
  { label: "홈페이지", href: "https://www.plomus.com/" },
  { label: "X", href: "https://x.com/plomus_official" },
  { label: "Instagram", href: "https://www.instagram.com/plomus_official" },
  { label: "Threads", href: "https://www.threads.com/@plomus_official" },
  { label: "YouTube PLoMUS Music", href: "https://www.youtube.com/@plomusmusic" },
  { label: "TikTok", href: "https://www.tiktok.com/@admin.plomus" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/admin-plomus-0799a643b/" },
  { label: "네이버 블로그", href: "https://blog.naver.com/plomuslab" },
  { label: "Blogger", href: "https://creator-blog.plomus.com/" },
];

type LinksPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LinksPage({ searchParams }: LinksPageProps) {
  const utm = pickUtm(await searchParams);
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-5 py-10">
      <Image
        src="/links/plomus-avatar.png"
        alt="PLoMUS 로고"
        width={96}
        height={96}
        priority
        unoptimized
        className="h-24 w-24 rounded-full shadow-sm"
      />
      <h1 className="mt-4 text-2xl font-bold tracking-[-0.02em]">{title}</h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">{tagline}</p>
      {/* New-release card: always first, above every other button. Data comes
          from `newRelease` in src/lib/goLinks.ts (one entry to swap). */}
      <section className="mt-8 w-full" aria-label="최신 발매" data-testid="new-release">
        <a
          href={goHref("new-release", utm)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`최신 발매 ${newRelease.title}`}
          aria-describedby="note-new-release"
          className="block w-full rounded-xl border-2 border-foreground bg-foreground px-4 py-4 text-center text-background transition-opacity hover:opacity-85 focus-visible:outline-2"
        >
          <span className="block text-xs font-bold uppercase tracking-[0.12em] opacity-80">New</span>
          <span className="mt-1 block text-lg font-bold">최신 발매 {newRelease.title}</span>
          <span id="note-new-release" className="mt-0.5 block text-sm font-normal opacity-80">{newRelease.releaseDate.replaceAll("-", ".")} 발매 · Spotify에서 듣기</span>
        </a>
      </section>
      <ul className="mt-3 flex w-full flex-col gap-3" data-testid="links-list">
        {links.map((link) => {
          const href = "slug" in link ? goHref(link.slug, utm) : link.href;
          const adult = "slug" in link && link.adult;
          const noteId = link.note ? `note-${"slug" in link ? link.slug : link.label}` : undefined;
          return (
            <li key={link.label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={adult ? `${link.label} (18세 이상)` : link.label}
                aria-describedby={noteId}
                className="block w-full rounded-xl border border-border bg-background px-4 py-3.5 text-center text-base font-semibold transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  {link.label}
                  {adult ? (
                    <span
                      data-testid="adult-badge"
                      aria-hidden="true"
                      className="rounded-md bg-red-600 px-1.5 py-0.5 text-xs font-bold leading-none text-white"
                    >
                      18+
                    </span>
                  ) : null}
                </span>
                {link.note ? (
                  <span id={noteId} className="mt-0.5 block text-xs font-normal opacity-70">{link.note}</span>
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
