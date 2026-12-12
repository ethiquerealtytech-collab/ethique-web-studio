import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  poweredByHeader: false,
  async redirects() {
    // Canonical host is ethiquerealty.com (see DOMAIN.md). .in and www redirect.
    const toCom = "https://ethiquerealty.com/:path*";
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ethiquerealty.com" }],
        destination: toCom,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "ethiquerealty.in" }],
        destination: toCom,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ethiquerealty.in" }],
        destination: toCom,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/v2/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/hero/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/og-default.jpg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
