import type { Metadata } from "next";
import type { Locale } from "@/lib/locale";
import { getLocaleMeta, hreflangAlternates, locales } from "@/lib/locale";
import { siteConfig, siteDescription, siteTitle } from "@/lib/site";

function ogAlt(locale: Locale) {
  switch (locale) {
    case "gu":
      return "ધોલેરા કોરિડોર: Ethique Realty લેન્ડ એડવાઇઝરી";
    case "mr":
      return "धोलेरा कॉरिडॉर: Ethique Realty लँड अॅडव्हायझरी";
    case "hi":
      return "धोलेरा कॉरिडोर: Ethique Realty लैंड एडवाइज़री";
    default:
      return "Dholera corridor view for Ethique Realty land advisory";
  }
}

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
      type: "website",
      siteName: siteConfig.name,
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
          alt: ogAlt(locale),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
