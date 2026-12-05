import type { Metadata } from "next";
import type { Locale } from "@/lib/locale";
import { getLocaleMeta, hreflangAlternates, locales } from "@/lib/locale";
import { siteConfig, siteDescription, siteTitle } from "@/lib/site";

export function buildLocaleMetadata(locale: Locale): Metadata {
  const meta = getLocaleMeta(locale);
  const title = siteTitle(locale);
  const description = siteDescription(locale);
  const url =
    meta.path === "/" ? siteConfig.url : `${siteConfig.url}${meta.path}`;
  const alternateLocales = locales
    .filter((l) => l.code !== locale)
    .map((l) => l.bcp47);

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: meta.path,
      languages: hreflangAlternates,
    },
    openGraph: {
      locale: meta.bcp47,
      alternateLocale: alternateLocales,
      url,
      title,
      description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt:
            locale === "gu"
              ? "ધોલેરા કોરિડોર: Ethique Realty લેન્ડ એડવાઇઝરી"
              : locale === "mr"
                ? "धोलेरा कॉरिडॉर: Ethique Realty लँड अॅडव्हायझरी"
                : locale === "hi"
                  ? "धोलेरा कॉरिडोर: Ethique Realty लैंड एडवाइज़री"
                  : "Dholera corridor view for Ethique Realty land advisory",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
    },
  };
}
