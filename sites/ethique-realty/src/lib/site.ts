import { hreflangAlternates as localeHreflang } from "@/lib/locale";
import type { Locale } from "@/lib/locale";

/** Canonical site facts for Ethique Realty (SEO + schema). */
export const siteConfig = {
  name: "Ethique Realty",
  legalName: "Ethique Realty",
  tagline: "Your Ethical Partner",
  taglineHi: "आपका नैतिक साथी",
  taglineGu: "તમારો નૈતિક ભાગીદાર",
  taglineMr: "तुमचा नैतिक भागीदार",
  url: "https://ethiquerealty.com",
  email: "info@ethiquerealty.com",
  phoneDisplay: "+91 85951 11222",
  phoneE164: "+918595111222",
  whatsappUrl: "https://wa.me/918595111222",
  sisterSite: "https://ethiqueinfra.com",
  localeDefault: "en-IN",
  localeHi: "hi-IN",
  localeGu: "gu-IN",
  localeMr: "mr-IN",
  ogImage: "/og-default.jpg",
  logo: "/logo-light-clean.png",
  icon: "/icon-512.png",
  areaServed: "Dholera Special Investment Region, Gujarat, India",
  /** Approximate centre of DSIR for geo schema (public planning context). */
  geo: {
    latitude: 22.2475,
    longitude: 72.2014,
  },
  title: {
    en: "Dholera Land Advisory | Ethique Realty",
    hi: "धोलेरा लैंड एडवाइज़री | Ethique Realty",
    gu: "ધોલેરા લેન્ડ એડવાઇઝરી | Ethique Realty",
    mr: "धोलेरा लँड अॅडव्हायझरी | Ethique Realty",
  },
  description: {
    en: "Ethique Realty helps buyers and investors in Dholera Smart City with clear paperwork checks, guided site visits, and honest land advice. Papers first, investment next.",
    hi: "Ethique Realty धोलेरा स्मार्ट सिटी में खरीदारों और इन्वेस्टर्स की मदद करता है: साफ़ कागज़ात जाँच, गाइडेड साइट विज़िट, और ईमानदार लैंड सलाह। पहले कागज़ात. फिर निवेश।",
    gu: "Ethique Realty ધોલેરા સ્માર્ટ સિટીમાં ખરીદદારો અને ઇન્વેસ્ટર્સને મદદ કરે છે: સ્પષ્ટ કાગળો તપાસ, ગાઇડેડ સાઇટ વિઝિટ, અને પ્રમાણિક લેન્ડ સલાહ. પહેલાં કાગળો. પછી રોકાણ.",
    mr: "Ethique Realty धोलेरा स्मार्ट सिटीमध्ये खरेदीदार आणि इन्व्हेस्टर्सना मदत करते: स्पष्ट कागदपत्र तपासणी, गाइडेड साइट व्हिजिट, आणि प्रामाणिक लँड सल्ला. आधी कागदपत्रे. नंतर गुंतवणूक.",
  },
  keywords: [
    "Dholera land advisory",
    "Dholera Smart City plots",
    "Dholera SIR",
    "Ethique Realty",
    "Gujarat land investment",
    "Dholera site visit",
  ],
} as const;

export const hreflangAlternates = localeHreflang;

export function siteTitle(locale: Locale) {
  return siteConfig.title[locale];
}

export function siteDescription(locale: Locale) {
  return siteConfig.description[locale];
}

export function siteTagline(locale: Locale) {
  switch (locale) {
    case "hi":
      return siteConfig.taglineHi;
    case "gu":
      return siteConfig.taglineGu;
    case "mr":
      return siteConfig.taglineMr;
    default:
      return siteConfig.tagline;
  }
}
