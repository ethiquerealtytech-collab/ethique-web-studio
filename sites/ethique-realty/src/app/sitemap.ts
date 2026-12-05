import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          "en-IN": siteConfig.url,
          "hi-IN": `${siteConfig.url}/hi`,
        },
      },
    },
    {
      url: `${siteConfig.url}/hi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          "en-IN": siteConfig.url,
          "hi-IN": `${siteConfig.url}/hi`,
        },
      },
    },
  ];
}
