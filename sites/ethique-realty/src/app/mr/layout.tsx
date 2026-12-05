import { HtmlLang } from "@/components/HtmlLang";
import { buildLocaleMetadata } from "@/lib/localeMetadata";

export const metadata = buildLocaleMetadata("mr");

export default function MarathiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HtmlLang lang="mr-IN" />
      {children}
    </>
  );
}
