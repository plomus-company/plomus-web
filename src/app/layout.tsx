import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { absoluteUrl, officialProfiles, siteConfig } from "@/data/site";
import { FirebaseAnalytics } from "@/lib/firebaseAnalytics";
import "./globals.css";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  alternateName: siteConfig.englishName,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  description: siteConfig.oneLiner,
  founder: {
    "@type": "Person",
    name: siteConfig.representativeName,
  },
  foundingDate: siteConfig.openingDate,
  taxID: siteConfig.businessRegistrationNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressCountry: "KR",
    addressLocality: "서울",
  },
  areaServed: siteConfig.serviceAreas,
  logo: absoluteUrl("/opengraph-image"),
  image: absoluteUrl("/opengraph-image"),
  sameAs: officialProfiles,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      areaServed: "KR",
      availableLanguage: ["Korean"],
    },
  ],
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#localbusiness`,
  name: siteConfig.name,
  alternateName: siteConfig.englishName,
  url: siteConfig.url,
  image: absoluteUrl("/opengraph-image"),
  email: siteConfig.email,
  telephone: siteConfig.phone,
  priceRange: "문의",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressCountry: "KR",
    addressRegion: "서울특별시",
    addressLocality: "서초구",
  },
  areaServed: siteConfig.serviceAreas,
  serviceType: [
    "디지털 채널 구축",
    "AI 발주·제안 자동화",
    "모바일 커머스 운영",
    "등기견적 비교 베타",
    "QR 문의 접점 운영",
    "고객·파트너 매칭 운영",
    "공공데이터 AI 데이터허브",
    "실시간 이벤트 레이어",
    "모바일 게임 개발·운영",
    "AI 숏폼 제작 데이터셋",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  inLanguage: "ko-KR",
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const defaultOgImage = {
  url: absoluteUrl("/opengraph-image"),
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — 디지털 채널 자립을 지원합니다`,
};

const verificationOther = {
  ...(siteConfig.searchVerification.bing
    ? { "msvalidate.01": siteConfig.searchVerification.bing }
    : {}),
  ...(siteConfig.searchVerification.naver
    ? { "naver-site-verification": siteConfig.searchVerification.naver }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.representativeName, url: siteConfig.url }],
  creator: siteConfig.representativeName,
  publisher: siteConfig.name,
  category: "technology",
  keywords: [...siteConfig.keywords],
  title: {
    default: `${siteConfig.name} · 디지털 채널 자립을 지원합니다`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} · 디지털 채널 자립을 지원합니다`,
    description: siteConfig.description,
    locale: "ko_KR",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [defaultOgImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: siteConfig.searchVerification.google,
    other:
      Object.keys(verificationOther).length > 0 ? verificationOther : undefined,
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "geo.region": siteConfig.region,
    "geo.placename": siteConfig.locality,
    "business:contact_data:country_name": "대한민국",
    "business:contact_data:region": "서울특별시",
    "business:contact_data:locality": "서초구",
    "business:contact_data:email": siteConfig.email,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1422",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <a className="skip-to-content" href="#main">
          본문으로 건너뛰기
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        <FirebaseAnalytics />
      </body>
    </html>
  );
}
