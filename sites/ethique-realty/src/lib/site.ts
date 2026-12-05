/** Canonical site facts for Ethique Realty (SEO + schema). */
export const siteConfig = {
  name: "Ethique Realty",
  legalName: "Ethique Realty",
  tagline: "Your Ethical Partner",
  taglineHi: "आपका नैतिक साथी",
  url: "https://ethiquerealty.com",
  email: "info@ethiquerealty.com",
  phoneDisplay: "+91 85951 11222",
  phoneE164: "+918595111222",
  whatsappUrl: "https://wa.me/918595111222",
  sisterSite: "https://ethiqueinfra.com",
  localeDefault: "en-IN",
  localeHi: "hi-IN",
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
  },
  description: {
    en: "Ethique Realty helps buyers and investors in Dholera Smart City with clear paperwork checks, guided site visits, and honest land advice. No brochure pressure.",
    hi: "Ethique Realty धोलेरा स्मार्ट सिटी में खरीदारों और इन्वेस्टर्स की मदद करता है: साफ़ कागज़ात जाँच, गाइडेड साइट विज़िट, और ईमानदार लैंड सलाह। कोई ब्रॉशर दबाव नहीं।",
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

export const hreflangAlternates = {
  "en-IN": "/",
  "hi-IN": "/hi",
  "x-default": "/",
} as const;
