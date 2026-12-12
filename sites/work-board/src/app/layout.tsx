import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0f1216",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Work Board | Domains & status",
  description:
    "Internal board of Vercel projects, domains, and drift. Not a public marketing site.",
  applicationName: "Ethique Work Board",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">
        <a className="skip" href="#projects">
          Skip to projects
        </a>
        {children}
      </body>
    </html>
  );
}
