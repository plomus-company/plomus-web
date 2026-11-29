import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

function formatDaumWebmasterToolLine() {
  const token = siteConfig.searchVerification.daumWebmasterTool;
  if (!token || /[\r\n]/.test(token)) return undefined;
  if (token.startsWith("#DaumWebMasterTool:")) return token;
  if (token.startsWith("DaumWebMasterTool:")) return `#${token}`;
  return `#DaumWebMasterTool:${token}`;
}

export function GET() {
  const lines = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    "# Demo pages and the ownership verification notice use page-level noindex.",
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
    `Host: ${siteConfig.url}`,
    `# LLMs: ${siteConfig.url}/llms.txt`,
  ];
  const daumLine = formatDaumWebmasterToolLine();
  if (daumLine) lines.push("", daumLine);

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
