import { portfolioServices } from "@/data/portfolio";
import { insights } from "@/data/insights";
import { services } from "@/data/services";
import { absoluteUrl, siteConfig } from "@/data/site";

export const dynamic = "force-static";

function linesForLinks(items: Array<{ label: string; href: string }>) {
  return items.map((item) => `- ${item.label}: ${absoluteUrl(item.href)}`);
}

export function GET() {
  const serviceLines = linesForLinks(
    services.map((service) => ({
      label: service.title,
      href: `/services/${service.slug}`,
    })),
  );
  const portfolioLines = portfolioServices.map(
    (service) => `- ${service.name}: ${service.url} (${service.status})`,
  );
  const insightLines = linesForLinks(
    insights.map((insight) => ({
      label: insight.title,
      href: insight.href,
    })),
  );

  const body = [
    "# Plomus",
    "",
    `Official site: ${siteConfig.url}`,
    `Last updated: ${siteConfig.updatedAt}`,
    "",
    "## Summary",
    siteConfig.description,
    "",
    "## Primary Pages",
    `- Home: ${siteConfig.url}`,
    `- Services: ${absoluteUrl("/services")}`,
    `- Portfolio: ${absoluteUrl("/portfolio")}`,
    `- Products: ${absoluteUrl("/products")}`,
    `- Insights: ${absoluteUrl("/insights")}`,
    `- Contact: ${absoluteUrl("/contact")}`,
    "",
    "## Services",
    ...serviceLines,
    "",
    "## Verified External Portfolio",
    ...portfolioLines,
    "",
    "## Insights",
    ...insightLines,
    "",
    "## Contact",
    `- Email: ${siteConfig.email}`,
    `- Address: ${siteConfig.address}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
