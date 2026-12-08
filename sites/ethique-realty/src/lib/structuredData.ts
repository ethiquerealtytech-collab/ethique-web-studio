import { getFaq } from "@/data/faq";
import type { Story } from "@/data/stories";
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

function serviceName(locale: Locale) {
  switch (locale) {
    case "gu":
      return "ધોલેરા લેન્ડ એડવાઇઝરી";
    case "mr":
      return "धोलेरा लँड अॅडव्हायझरी";
    case "hi":
      return "धोलेरा लैंड एडवाइज़री";
    default:
      return "Dholera land advisory";
  }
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
          "Commercial plots",
          "Bulk land",
          "Land documentation guidance",
        ],
        knowsLanguage: locales.map((l) => l.englishLabel),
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
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absolute(siteConfig.ogImage),
        },
        breadcrumb: { "@id": `${pageUrl}/#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}/#faq` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2"],
        },
      },
      {
        "@type": "Service",
        // Page-scoped id so localized name/description stay one entity per URL
        "@id": `${pageUrl}/#land-advisory`,
        name: serviceName(locale),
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

/** JSON-LD for English corridor story notes (EN-only pages). */
export function buildStoryJsonLd(story: Story) {
  const pageUrl = `${siteConfig.url}/stories/${story.slug}`;
  const imageUrl = absolute(story.image);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${story.title} | Ethique Realty`,
        description: story.excerpt,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#org` },
        inLanguage: "en-IN",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#article` },
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: story.title,
        description: story.excerpt,
        image: imageUrl,
        url: pageUrl,
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        author: { "@id": `${siteConfig.url}/#org` },
        publisher: { "@id": `${siteConfig.url}/#org` },
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: {
          "@type": "Place",
          name: siteConfig.areaServed,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Corridor notes",
            item: `${siteConfig.url}/#places`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: story.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
