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
  const words = title.split(/[^\p{L}\p{M}\p{N}]+/u);
  return words.includes(siteConfig.name) ? title : `${title} · ${siteConfig.name}`;
}

function canonicalUrl(path: string) {
  try {
    const url = new URL(path, siteConfig.url);
    if (
      url.origin !== siteConfig.url ||
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      url.username ||
      url.password
    ) {
      return null;
    }

    url.pathname = url.pathname.replace(/\/+/g, "/").replace(/\/$/, "") || "/";
    url.search = "";
    url.hash = "";
    return url.href;
  } catch {
    return null;
  }
}

function articleDate(value?: string) {
  const parts = value?.trim().match(
    /^(\d{4})-(\d{1,2})(?:-(\d{1,2})(?:(T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(\.\d+)?)?)(Z|[+-]\d{2}:?\d{2})?)?)?$/,
  );
  if (!parts) return undefined;

  const [, year, month, day = "01", clock, fraction = "", offset] = parts;
  const date = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const calendarDate = new Date(`${date}T00:00:00Z`);
  if (
    !Number.isFinite(calendarDate.getTime()) ||
    calendarDate.toISOString().slice(0, 10) !== date
  ) {
    return undefined;
  }

  // Dates without an offset follow the sitemap's Korean calendar convention.
  const wholeSecond = clock?.split(".")[0] ?? "T00:00:00";
  const timestamp = Date.parse(`${date}${wholeSecond}${offset ?? "+09:00"}`);
  if (!Number.isFinite(timestamp)) return undefined;

  return {
    value: `${date}${clock ?? ""}${offset ?? ""}`,
    timestamp,
    fraction: fraction.replace(/0+$/, "").slice(1),
  };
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
  const pageDescription = description.trim() ? description : siteConfig.description;
  const url = canonicalUrl(path);
  const image = absoluteUrl("/opengraph-image");

  const base: Metadata = {
    title: { absolute: brandedTitle },
    description: pageDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      url: url ?? undefined,
      siteName: siteConfig.name,
      title: brandedTitle,
      description: pageDescription,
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
      description: pageDescription,
      images: [image],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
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
  };

  if (type === "article") {
    const published = articleDate(publishedTime);
    const modified = articleDate(modifiedTime);
    const validModified = modified && (
      !published ||
      modified.timestamp > published.timestamp ||
      (modified.timestamp === published.timestamp && modified.fraction >= published.fraction)
    );
    base.openGraph = {
      ...base.openGraph,
      type: "article",
      publishedTime: published?.value,
      modifiedTime: validModified ? modified.value : undefined,
    };
  }

  return base;
}
