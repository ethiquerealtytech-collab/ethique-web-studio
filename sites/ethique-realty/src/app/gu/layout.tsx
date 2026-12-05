import { HtmlLang } from "@/components/HtmlLang";
import { buildLocaleMetadata } from "@/lib/localeMetadata";

export const metadata = buildLocaleMetadata("gu");

export default function GujaratiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HtmlLang lang="gu-IN" />
      {children}
    </>
  );
}
