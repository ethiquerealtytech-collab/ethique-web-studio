import type { MetadataRoute } from "next";
import { stories } from "@/data/stories";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const core: MetadataRoute.Sitemap = [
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

  const storyEntries: MetadataRoute.Sitemap = stories.map((story) => ({
    url: `${siteConfig.url}/stories/${story.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...core, ...storyEntries];
}
