import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/data/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

function withBrand(title: string) {
  return title.includes(siteConfig.name) ? title : `${title} · ${siteConfig.name}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const brandedTitle = withBrand(title);
  const url = absoluteUrl(path);
  const image = absoluteUrl("/opengraph-image");

  const base: Metadata = {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      url,
      siteName: siteConfig.name,
      title: brandedTitle,
      description,
      locale: "ko_KR",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — 디지털 채널 자립을 지원합니다`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [image],
    },
  };

  if (type === "article") {
    base.openGraph = {
      ...base.openGraph,
      type: "article",
      publishedTime,
      modifiedTime,
    };
  }

  if (noIndex) {
    base.robots = {
      index: false,
      follow: false,
    };
  }

  return base;
}
