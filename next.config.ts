import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Content-Security-Policy",
    value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // Vercel supplies HSTS at the edge. Preview indexing policy is independent
    // of canonical metadata, which continues to point to the public site.
    const previewHeaders =
      process.env.VERCEL_ENV === "preview"
        ? [{ key: "X-Robots-Tag", value: "noindex" }]
        : [];
    return [
      {
        source: "/:path*",
        headers: [...securityHeaders, ...previewHeaders],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Keep /.well-known/* served directly on the apex host so ownership
        // verifiers that do not follow redirects can read it.
        source: "/:path((?!\\.well-known/).*)",
        has: [{ type: "host", value: "plomus.com" }],
        destination: "https://www.plomus.com/:path",
        permanent: true,
      },
      {
        // This product page closed on 2026-12-15. Old links land on the portfolio page.
        source: "/products/legal-quote",
        destination: "/portfolio",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
