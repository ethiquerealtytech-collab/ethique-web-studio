import type { MetadataRoute } from "next";
import { stories } from "@/data/stories";
import { absoluteHreflangAlternates, locales } from "@/lib/locale";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const languageMap = absoluteHreflangAlternates(siteConfig.url);

  const core: MetadataRoute.Sitemap = locales.map((locale) => {
    const url =
      locale.path === "/" ? siteConfig.url : `${siteConfig.url}${locale.path}`;
    return {
      url,
      lastModified,
      changeFrequency: "weekly" as const,
      // EN + HI primary; GU + MR still indexed, slightly lower priority
      priority: locale.primary ? (locale.code === "en" ? 1 : 0.95) : 0.85,
      alternates: {
        languages: languageMap,
      },
    };
  });

  // Stories are English-only. Do not invent hreflang for missing locales.
  const storyEntries: MetadataRoute.Sitemap = stories.map((story) => ({
    url: `${siteConfig.url}/stories/${story.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const research: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.url}/research`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  return [...core, ...research, ...storyEntries];
}
