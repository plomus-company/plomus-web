import { openPortfolioServices } from "@/data/portfolio";
import { englishBlogs } from "@/data/blogs";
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
  const portfolioLines = openPortfolioServices.map(
    (service) => `- ${service.name}: ${service.url} (${service.status})`,
  );
  const blogLines = englishBlogs.map(
    (blog) => `- ${blog.name}: ${blog.url}`,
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
    "Plomus focuses on small, verifiable digital-channel launches: inquiry and quotation intake, AI-assisted proposal workflows, mobile commerce operations, and externally deployed MVP proof points.",
    "",
    "## Primary Pages",
    `- Home: ${siteConfig.url}`,
    `- Services: ${absoluteUrl("/services")}`,
    `- Portfolio: ${absoluteUrl("/portfolio")}`,
    `- Products: ${absoluteUrl("/products")}`,
    `- Insights: ${absoluteUrl("/insights")}`,
    `- Characters: ${absoluteUrl("/characters")}`,
    `- Music: ${absoluteUrl("/music")}`,
    `- Webtoon: ${absoluteUrl("/webtoon")}`,
    `- Picture books: ${absoluteUrl("/storybooks")}`,
    `- Public projects: ${absoluteUrl("/projects")}`,
    `- Games: ${absoluteUrl("/games")}`,
    `- Contact: ${absoluteUrl("/contact")}`,
    "",
    "## Services",
    ...serviceLines,
    "",
    "## Verified External Portfolio",
    ...portfolioLines,
    "",
    "## English Blogs",
    ...blogLines,
    "",
    "## Insights",
    ...insightLines,
    "",
    "## Contact",
    `- Email: ${siteConfig.email}`,
    `- Address: ${siteConfig.address}`,
    `- Response target: ${siteConfig.responseWindow}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
