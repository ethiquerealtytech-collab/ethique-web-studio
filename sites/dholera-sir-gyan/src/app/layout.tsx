import type { Metadata } from "next";
import { Syne, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const sans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://dholerasirgyan.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dholera SIR Gyan | Clear knowledge on Dholera SIR",
    template: "%s | Dholera SIR Gyan",
  },
  description:
    "Free live online sessions on Dholera Special Investment Region — plain language, clear context, no plot pitch.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dholera SIR Gyan",
    description:
      "Know Dholera SIR before you decide — free live sessions, honest basics.",
    url: siteUrl,
    siteName: "Dholera SIR Gyan",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dholera SIR Gyan",
    description:
      "Clear knowledge on Dholera SIR — free live sessions and enquire.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
