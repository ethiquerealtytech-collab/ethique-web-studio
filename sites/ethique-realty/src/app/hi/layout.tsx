import type { Metadata } from "next";
import { HtmlLang } from "@/components/HtmlLang";
import { hreflangAlternates, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title.hi,
  },
  description: siteConfig.description.hi,
  alternates: {
    canonical: "/hi",
    languages: hreflangAlternates,
  },
  openGraph: {
    locale: siteConfig.localeHi,
    alternateLocale: [siteConfig.localeDefault],
    url: `${siteConfig.url}/hi`,
    title: siteConfig.title.hi,
    description: siteConfig.description.hi,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "धोलेरा कॉरिडोर: Ethique Realty लैंड एडवाइज़री",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title.hi,
    description: siteConfig.description.hi,
    images: [siteConfig.ogImage],
  },
};

export default function HindiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HtmlLang lang="hi-IN" />
      {children}
    </>
  );
}
