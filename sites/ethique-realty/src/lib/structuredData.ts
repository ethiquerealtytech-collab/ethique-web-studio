import { getFaq } from "@/data/faq";
import type { Locale } from "@/lib/locale";
import { getLocaleMeta, locales } from "@/lib/locale";
import { siteConfig, siteDescription, siteTagline, siteTitle } from "@/lib/site";

function absolute(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

function faqEntities(items: ReturnType<typeof getFaq>) {
  return items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));
}

function pageUrlFor(locale: Locale) {
  const path = getLocaleMeta(locale).path;
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

/** JSON-LD graph for homepage. Keep claims factual. */
export function buildHomeJsonLd(locale: Locale) {
  const pageUrl = pageUrlFor(locale);
  const description = siteDescription(locale);
  const pageName = siteTitle(locale);
  const faqs = getFaq(locale);
  const meta = getLocaleMeta(locale);
  const breadcrumbExtra =
    locale === "en"
      ? []
      : [
          {
            "@type": "ListItem",
            position: 2,
            name: meta.nativeLabel,
            item: pageUrl,
          },
        ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": `${siteConfig.url}/#org`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        logo: absolute(siteConfig.logo),
        image: absolute(siteConfig.ogImage),
        email: siteConfig.email,
        telephone: siteConfig.phoneE164,
        slogan: siteTagline(locale),
        description,
        areaServed: {
          "@type": "Place",
          name: siteConfig.areaServed,
          geo: {
            "@type": "GeoCoordinates",
            latitude: siteConfig.geo.latitude,
            longitude: siteConfig.geo.longitude,
          },
          address: {
            "@type": "PostalAddress",
            addressRegion: "Gujarat",
            addressCountry: "IN",
            addressLocality: "Dholera",
          },
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: siteConfig.phoneE164,
            email: siteConfig.email,
            availableLanguage: ["English", "Hindi", "Gujarati", "Marathi"],
            areaServed: "IN",
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            url: siteConfig.whatsappUrl,
            availableLanguage: ["English", "Hindi", "Gujarati", "Marathi"],
          },
        ],
        sameAs: [siteConfig.sisterSite, siteConfig.whatsappUrl],
        knowsAbout: [
          "Dholera Special Investment Region",
          "Dholera Smart City land",
          "Residential plots",
          "Investment parcels",
          "Land documentation guidance",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": `${siteConfig.url}/#org` },
        inLanguage: locales.map((l) => l.bcp47),
        potentialAction: {
          "@type": "CommunicateAction",
          name: "Enquire on WhatsApp",
          target: siteConfig.whatsappUrl,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}/#webpage`,
        url: pageUrl,
        name: pageName,
        description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#org` },
        inLanguage: meta.bcp47,
        primaryImageOfPage: absolute(siteConfig.ogImage),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2"],
        },
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#land-advisory`,
        name:
          locale === "gu"
            ? "ધોલેરા લેન્ડ એડવાઇઝરી"
            : locale === "mr"
              ? "धोलेरा लँड अॅडव्हायझरी"
              : locale === "hi"
                ? "धोलेरा लैंड एडवाइज़री"
                : "Dholera land advisory",
        serviceType: "Real estate advisory",
        provider: { "@id": `${siteConfig.url}/#org` },
        areaServed: siteConfig.areaServed,
        description,
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          url: `${pageUrl}#enquire`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}/#faq`,
        url: `${pageUrl}#faq`,
        isPartOf: { "@id": `${pageUrl}/#webpage` },
        inLanguage: meta.bcp47,
        mainEntity: faqEntities(faqs),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: siteConfig.url,
          },
          ...breadcrumbExtra,
        ],
      },
    ],
  };
}
