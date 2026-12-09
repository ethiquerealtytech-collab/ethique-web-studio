import type { NextConfig } from "next";
import path from "node:path";

// The status file lives in studio/, outside this app. Turbopack only follows
// it when the monorepo root is this repo, not the app folder.
const repoRoot = path.resolve(process.cwd(), "../..");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Root AGENTS.md is the binding instruction file. Do not emit a second one.
  agentRules: false,
  outputFileTracingRoot: repoRoot,
  turbopack: {
    root: repoRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/game", destination: "/map", permanent: false },
      { source: "/hi/game", destination: "/hi/map", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
