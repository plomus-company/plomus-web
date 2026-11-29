import { absoluteUrl, siteConfig } from "@/data/site";

type JsonLdValue = Record<string, unknown>;

export function JsonLd({ data, id }: { data: JsonLdValue; id?: string }) {
  return (
    <script
      type="application/ld+json"
      data-jsonld-id={id}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export type BreadcrumbEntry = { name: string; href: string };

export function breadcrumbJsonLd(entries: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: absoluteUrl(entry.href),
    })),
  };
}

export function articleJsonLd(input: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: absoluteUrl(input.url),
    datePublished: input.datePublished,
    articleSection: input.category,
    inLanguage: "ko-KR",
    image: absoluteUrl("/opengraph-image"),
    author: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function itemListJsonLd(input: {
  name: string;
  url: string;
  items: { name: string; description: string; href: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: input.name,
    url: absoluteUrl(input.url),
    itemListElement: input.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: item.href.startsWith("http") ? item.href : absoluteUrl(item.href),
      name: item.name,
      description: item.description,
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  url: string;
  audience: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.url),
    serviceType: input.serviceType,
    areaServed: siteConfig.serviceAreas,
    audience: {
      "@type": "Audience",
      audienceType: input.audience,
    },
    provider: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "ko-KR",
  };
}
