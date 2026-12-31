import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { insights } from "@/data/insights";
import { portfolioVerifiedAt } from "@/data/portfolio";

function dateFrom(value?: string) {
  const parts = value?.trim().match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/);
  if (!parts) return undefined;

  const [, year, month, day = "01"] = parts;
  const normalized = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const calendarDate = new Date(`${normalized}T00:00:00Z`);
  if (
    !Number.isFinite(calendarDate.getTime()) ||
    calendarDate.toISOString().slice(0, 10) !== normalized
  ) {
    return undefined;
  }

  return new Date(`${normalized}T00:00:00+09:00`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteLastModified = dateFrom(siteConfig.updatedAt);
  const portfolioLastModified = dateFrom(portfolioVerifiedAt);
  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.7 },
    { path: "/services", priority: 0.8 },
    { path: "/portfolio", priority: 0.85, lastModified: portfolioLastModified },
    { path: "/products", priority: 0.75 },
    { path: "/characters", priority: 0.6 },
    { path: "/music", priority: 0.6 },
    { path: "/webtoon", priority: 0.6 },
    { path: "/storybooks", priority: 0.6 },
    { path: "/projects", priority: 0.8, lastModified: portfolioLastModified },
    { path: "/games", priority: 0.6 },
    { path: "/insights", priority: 0.65 },
    { path: "/contact", priority: 0.7 },
    { path: "/links", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ].map(({ path, priority, lastModified = siteLastModified }) => ({
    url: path === "/" ? siteConfig.url : absoluteUrl(path),
    lastModified,
    changeFrequency: "weekly" as const,
    priority,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    lastModified: siteLastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insights.map((insight) => ({
    url: absoluteUrl(insight.href),
    lastModified: dateFrom(insight.reviewedAt) ?? dateFrom(insight.publishedAt),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const productRoutes: MetadataRoute.Sitemap = [
    "/products/decisioning",
    "/products/commerce",
    "/products/labs",
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: siteLastModified,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...insightRoutes,
    ...productRoutes,
  ];
}
