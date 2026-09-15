import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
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
    ];
  },
};

export default nextConfig;
