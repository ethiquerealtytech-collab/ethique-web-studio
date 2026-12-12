import type { MetadataRoute } from "next";

/**
 * Internal board. Keep every path out of search.
 * On 12 Dec 2026, production /robots.txt returned 404 because the only
 * work-board deployment was 1 Dec 2026 (commit ef8f581), which does not
 * contain this file. The route is valid. It serves after the next deploy.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        disallow: "/",
      },
      {
        userAgent: "GPTBot",
        disallow: "/",
      },
      {
        userAgent: "ClaudeBot",
        disallow: "/",
      },
      {
        userAgent: "Google-Extended",
        disallow: "/",
      },
      {
        userAgent: "PerplexityBot",
        disallow: "/",
      },
      {
        userAgent: "Bytespider",
        disallow: "/",
      },
    ],
  };
}
