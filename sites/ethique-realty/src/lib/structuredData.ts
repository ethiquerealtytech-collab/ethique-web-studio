import { faqEn, faqHi, type FaqItem } from "@/data/faq";
import { siteConfig } from "@/lib/site";

type Locale = "en" | "hi";

function absolute(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

function faqEntities(items: FaqItem[]) {
  return items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));
}

/** JSON-LD graph for homepage (EN or HI). Keep claims factual. */
export function buildHomeJsonLd(locale: Locale) {
  const isHi = locale === "hi";
  const pageUrl = isHi ? `${siteConfig.url}/hi` : siteConfig.url;
  const description = isHi
    ? siteConfig.description.hi
    : siteConfig.description.en;
  const pageName = isHi ? siteConfig.title.hi : siteConfig.title.en;
  const faqs = isHi ? faqHi : faqEn;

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
        slogan: isHi ? siteConfig.taglineHi : siteConfig.tagline,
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
            availableLanguage: ["English", "Hindi"],
            areaServed: "IN",
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            url: siteConfig.whatsappUrl,
            availableLanguage: ["English", "Hindi"],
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
        inLanguage: [siteConfig.localeDefault, siteConfig.localeHi],
        potentialAction: {
          "@type": "CommunicateAction",
          name: isHi ? "Enquire on WhatsApp" : "Enquire on WhatsApp",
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
        inLanguage: isHi ? siteConfig.localeHi : siteConfig.localeDefault,
        primaryImageOfPage: absolute(siteConfig.ogImage),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2"],
        },
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#land-advisory`,
        name: isHi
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
        inLanguage: isHi ? siteConfig.localeHi : siteConfig.localeDefault,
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
          ...(isHi
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "हिन्दी",
                  item: `${siteConfig.url}/hi`,
                },
              ]
            : []),
        ],
      },
    ],
  };
}
