import type { MetadataRoute } from "next";
import { stories } from "@/data/stories";
import { locales } from "@/lib/locale";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const languageMap = Object.fromEntries(
    locales.map((l) => [
      l.bcp47,
      l.path === "/" ? siteConfig.url : `${siteConfig.url}${l.path}`,
    ]),
  ) as Record<string, string>;

  const core: MetadataRoute.Sitemap = locales.map((locale) => {
    const url =
      locale.path === "/" ? siteConfig.url : `${siteConfig.url}${locale.path}`;
    return {
      url,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: locale.primary ? (locale.code === "en" ? 1 : 0.95) : 0.85,
      alternates: {
        languages: languageMap,
      },
    };
  });

  const storyEntries: MetadataRoute.Sitemap = stories.map((story) => ({
    url: `${siteConfig.url}/stories/${story.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...core, ...storyEntries];
}
