import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Ethique Realty | Your Ethical Partner",
  description:
    "Ethique Realty — premium land advisory for Dholera Smart City. Verified documentation, guided site visits, and ethical investment support.",
  metadataBase: new URL("https://ethiquerealty.com"),
  alternates: {
    canonical: "https://ethiquerealty.com",
  },
  openGraph: {
    title: "Ethique Realty",
    description: "Your ethical partner for Dholera Smart City plots.",
    type: "website",
    url: "https://ethiquerealty.com",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">{children}</body>
    </html>
  );
}
