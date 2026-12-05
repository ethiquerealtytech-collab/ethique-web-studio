import { siteConfig } from "@/lib/site";

type Props = {
  locale?: "en" | "hi";
};

const copy = {
  en: {
    tagline: siteConfig.tagline,
    nav: [
      { href: "#about", label: "About" },
      { href: "#corridor", label: "Corridor" },
      { href: "#places", label: "Places" },
      { href: "#faq", label: "FAQ" },
      { href: "#enquire", label: "Enquire" },
    ],
    langHref: "/hi",
    langLabel: "हिन्दी",
    rights: "© 2026 Ethique Realty",
  },
  hi: {
    tagline: siteConfig.taglineHi,
    nav: [
      { href: "#about", label: "परिचय" },
      { href: "#corridor", label: "कॉरिडोर" },
      { href: "#places", label: "जगहें" },
      { href: "#faq", label: "सवाल" },
      { href: "#enquire", label: "पूछताछ" },
    ],
    langHref: "/",
    langLabel: "English",
    rights: "© 2026 Ethique Realty",
  },
};

export function SiteFooter({ locale = "en" }: Props) {
  const t = copy[locale];

  return (
    <footer className="border-t border-cognac/20 bg-ink px-5 py-12 text-cream/60 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl tracking-wide text-cream">
            {siteConfig.name}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cognac-soft">
            {t.tagline}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/55">
            {locale === "hi"
              ? "धोलेरा SIR में लैंड एडवाइज़री: कागज़ात पहले, साइट विज़िट, साफ़ सलाह।"
              : "Land advisory for Dholera SIR: papers first, site visits, clear advice."}
          </p>
        </div>

        <nav aria-label={locale === "hi" ? "फुटर नेव" : "Footer"}>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/40">
            {locale === "hi" ? "पेज" : "On this page"}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {t.nav.map((item) => (
              <li key={item.href}>
                <a className="hover:text-cognac-soft" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a className="hover:text-cognac-soft" href={t.langHref}>
                {t.langLabel}
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/40">
            {locale === "hi" ? "संपर्क" : "Contact"}
          </p>
          <ul className="mt-3 space-y-2 text-sm text-cream/75">
            <li>
              <a className="hover:text-cognac-soft" href={`tel:${siteConfig.phoneE164}`}>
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

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/45 md:flex-row md:items-center md:justify-between">
        <p>{t.rights}</p>
        <p>
          {siteConfig.areaServed}
        </p>
      </div>
    </footer>
  );
}
