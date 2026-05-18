import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "plomus.com" }],
        destination: "https://www.plomus.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
