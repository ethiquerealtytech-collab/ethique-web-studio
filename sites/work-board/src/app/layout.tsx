import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Work Board | Domains & status",
  description: "Living board of GoDaddy domains and what is happening on each site.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
