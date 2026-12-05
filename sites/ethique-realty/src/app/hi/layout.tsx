import { HtmlLang } from "@/components/HtmlLang";
import { buildLocaleMetadata } from "@/lib/localeMetadata";

export const metadata = buildLocaleMetadata("hi");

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
