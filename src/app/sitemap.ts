import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { insights } from "@/data/insights";
import { portfolioVerifiedAt } from "@/data/portfolio";

function dateFrom(value: string) {
  const normalized = /^\d{4}-\d{2}$/.test(value) ? `${value}-01` : value;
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
    { path: "/insights", priority: 0.65 },
    { path: "/contact", priority: 0.7 },
    { path: "/links", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ].map(({ path, priority, lastModified = siteLastModified }) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: siteLastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insights.map((insight) => ({
    url: `${siteConfig.url}${insight.href}`,
    lastModified: dateFrom(insight.reviewedAt ?? insight.publishedAt),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const productRoutes: MetadataRoute.Sitemap = [
    "/products/legal-quote",
    "/products/decisioning",
    "/products/commerce",
    "/products/labs",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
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
