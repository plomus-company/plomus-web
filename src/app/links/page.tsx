import type { Metadata } from "next";
import Image from "next/image";
import { absoluteUrl, siteConfig } from "@/data/site";

const title = "PLoMUS 플로머스";
const tagline = "AI로 만드는 캐릭터·음악·그림책 스튜디오";
const ogImage = absoluteUrl("/links/plomus-logo-512.png");

export const metadata: Metadata = {
  title: { absolute: `${title} | Links` },
  description: tagline,
  alternates: { canonical: "/links" },
  openGraph: {
    type: "website",
    url: absoluteUrl("/links"),
    siteName: siteConfig.name,
    title,
    description: tagline,
    locale: "ko_KR",
    images: [{ url: ogImage, width: 512, height: 512, alt: title }],
  },
  twitter: {
    card: "summary",
    title,
    description: tagline,
    images: [ogImage],
  },
};

// Order matters: rendered top to bottom.
// utm_source=linkinbio only on our own site (other platforms ignore/strip it).
const links = [
  { label: "LINE 스티커 전체 보기", href: "https://store.line.me/stickershop/author/6584850/ko" },
  { label: "LINE 이모지 전체 보기", href: "https://store.line.me/emojishop/author/12802706/ko" },
  { label: "홈페이지", href: "https://plomus.com/?utm_source=linkinbio&utm_medium=social&utm_campaign=links" },
  { label: "X", href: "https://x.com/plomus_official" },
  { label: "Instagram", href: "https://www.instagram.com/plomus_official" },
  { label: "Threads", href: "https://www.threads.com/@plomus_official" },
  { label: "YouTube 플로머스 실용픽", href: "https://www.youtube.com/@plomuspick" },
  { label: "YouTube PLoMUS Music", href: "https://www.youtube.com/@plomusmusic" },
  { label: "Spotify에서 PLOMUS 듣기", href: "https://open.spotify.com/artist/6WwIHqURWvEgrxURFS4uTa" },
  { label: "TikTok", href: "https://www.tiktok.com/@admin.plomus" },
  { label: "네이버 블로그", href: "https://blog.naver.com/plomuslab" },
  { label: "LINE 스티커", href: "https://line.me/S/sticker/37065860" },
] as const;

export default function LinksPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-5 py-10">
      <Image
        src="/links/plomus-logo.webp"
        alt="PLoMUS 로고"
        width={96}
        height={96}
        priority
        unoptimized
        className="h-24 w-24 rounded-full shadow-sm"
      />
      <h1 className="mt-4 text-2xl font-bold tracking-[-0.02em]">{title}</h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">{tagline}</p>
      <ul className="mt-8 flex w-full flex-col gap-3" data-testid="links-list">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-xl border border-border bg-background px-4 py-3.5 text-center text-base font-semibold transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
