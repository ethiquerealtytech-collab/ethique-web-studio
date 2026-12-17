import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { getHomeCopy } from "@/data/homeCopy";
import { getV2Copy } from "@/data/v2Copy";
import type { Locale } from "@/lib/locale";
import { siteConfig } from "@/lib/site";

type Props = {
  locale?: Locale;
};

export function SiteFooter({ locale = "en" }: Props) {
  const t = getHomeCopy(locale);
  const v2 = getV2Copy(locale);

  return (
    <footer className="border-t border-cognac/20 bg-ink py-12 text-cream/60">
      <div className="section-wrap grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl tracking-wide text-cream">
            {siteConfig.name}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cognac-soft">
            {t.footerTagline}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/55">
            {t.footerBlurb}
          </p>
          <div className="mt-5">
            <LocaleSwitcher locale={locale} tone="footer" includeSecondary />
          </div>
        </div>

        <nav aria-label={t.footerNavLabel}>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/40">
            {t.footerPagesLabel}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {t.footerNav.map((item) => (
              <li key={item.href}>
                <a className="inline-flex min-h-11 items-center hover:text-cognac-soft" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a className="inline-flex min-h-11 items-center hover:text-cognac-soft" href="/research">
                Dholera research
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/40">
            {t.footerContactLabel}
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cream/75">
            <li>
              <a
                className="hover:text-cognac-soft"
                href={`tel:${siteConfig.phoneE164}`}
              >
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                className="hover:text-cognac-soft"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                className="hover:text-cognac-soft"
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                className="hover:text-cognac-soft"
                href={siteConfig.sisterSite}
                target="_blank"
                rel="noopener noreferrer"
              >
                ethiqueinfra.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="section-wrap mt-10 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/45 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Ethique Realty</p>
        <p>{siteConfig.areaServed}</p>
      </div>
      <p className="section-wrap mt-3 text-[11px] leading-relaxed text-cream/35">
        Lothal dockyard photograph by{" "}
        <a
          className="underline underline-offset-2 hover:text-cognac-soft"
          href="https://commons.wikimedia.org/wiki/File:Lothal_Dockyard_N-GJ-60.jpg"
        >
          Jashjashjash
        </a>
        ,{" "}
        <a
          className="underline underline-offset-2 hover:text-cognac-soft"
          href="https://creativecommons.org/licenses/by-sa/4.0/"
        >
          CC BY-SA 4.0
        </a>
      </p>
    </footer>
  );
}
