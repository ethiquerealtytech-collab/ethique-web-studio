import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://dholerasirgyan.com/sitemap.xml",
    host: "https://dholerasirgyan.com",
  };
}
