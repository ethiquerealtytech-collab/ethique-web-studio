import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dholerasirgyan.com",
      lastModified: new Date("2026-11-30"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
