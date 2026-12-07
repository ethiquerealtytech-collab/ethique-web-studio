import Link from "next/link";
import { copy, whatsappLink, type Locale } from "@/data/copy";
import { RouteList } from "./RouteList";
import { SetLang } from "./SetLang";

/** Short labels for the diagram only. Full names and notes live in data/places.ts. */
const diagramLabels: Record<Locale, { stop: string; kind: string }[]> = {
  en: [
    { stop: "Ahmedabad", kind: "city" },
    { stop: "Expressway", kind: "verify" },
    { stop: "Diamond Circle", kind: "verify" },
    { stop: "Airport (planned)", kind: "planned" },
    { stop: "Industry, TP-3C", kind: "building" },
    { stop: "Cargo junction", kind: "verify" },
    { stop: "Port side", kind: "verify" },
    { stop: "Dholera", kind: "city" },
  ],
  hi: [
    { stop: "अहमदाबाद", kind: "city" },
    { stop: "एक्सप्रेसवे", kind: "verify" },
    { stop: "डायमंड सर्कल", kind: "verify" },
    { stop: "एयरपोर्ट (योजना)", kind: "planned" },
    { stop: "उद्योग, TP-3C", kind: "building" },
    { stop: "कार्गो जंक्शन", kind: "verify" },
    { stop: "बंदरगाह", kind: "verify" },
    { stop: "धोलेरा", kind: "city" },
  ],
};

const dotClass: Record<string, string> = {
  city: "fill-ink stroke-ink",
  planned: "fill-paper stroke-ink",
  building: "fill-accent stroke-accent",
  verify: "fill-tidal stroke-tidal",
};

const toneClass: Record<string, string> = {
  planned: "tag-planned",
  building: "tag-building",
  verify: "tag-verify",
};

export function Home({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const labels = diagramLabels[locale];

  return (
    <div className="min-h-dvh">
      <SetLang locale={locale} />

      <header className="wrap flex items-center justify-between gap-4 py-5">
        <Link href={locale === "hi" ? "/hi" : "/"} className="font-semibold tracking-tight">
          {t.brand}
          <span className="ml-2 text-xs font-normal text-muted">{t.workingName}</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <a href="#places" className="link">
            {t.nav.places}
          </a>
          <Link href={locale === "hi" ? "/hi/game" : "/game"} className="link">
            {t.nav.game}
          </Link>
          <Link href={t.switchTo.href} className="link" lang={locale === "hi" ? "en" : "hi"}>
            {t.switchTo.label}
          </Link>
        </nav>
      </header>

      <main>
        {/* Hero: one job, one main button. */}
        <section className="wrap enter grid items-center gap-10 py-10 md:grid-cols-[1.1fr_0.9fr] md:py-16">
          <div>
            <h1 className="text-[2.1rem] leading-[1.12] font-semibold tracking-tight md:text-[3.25rem]">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-7 text-muted">{t.hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={whatsappLink(locale)} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                {t.hero.primary}
              </a>
              <a href="#places" className="btn btn-ghost">
                {t.hero.secondary}
              </a>
            </div>
            <p className="mt-3 text-sm text-muted">{t.hero.primaryNote}</p>
          </div>

          <figure className="rounded-md border border-rule bg-white/60 p-6">
            <svg
              viewBox="0 0 280 440"
              role="img"
              aria-label={t.hero.diagramAlt}
              className="mx-auto h-auto w-full max-w-[300px]"
            >
              <line x1="60" y1="36" x2="60" y2="404" className="stroke-tidal" strokeWidth="3" />
              {labels.map((item, i) => {
                const y = 36 + i * 52;
                return (
                  <g key={item.stop}>
                    <circle cx="60" cy={y} r="8" className={`${dotClass[item.kind]}`} strokeWidth="2" />
                    <text x="88" y={y + 5} className="fill-ink text-[15px]">
                      {item.stop}
                    </text>
                  </g>
                );
              })}
            </svg>
            <figcaption className="mt-3 text-center text-xs text-muted">{t.hero.diagramCaption}</figcaption>
          </figure>
        </section>

        {/* Three statuses: the trust rule. */}
        <section className="wrap border-t border-rule py-14 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.layers.title}</h2>
          <p className="mt-2 max-w-xl text-muted">{t.layers.lead}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {t.layers.items.map((item) => (
              <li key={item.tag} className="card">
                <span className={`tag ${toneClass[item.tone]}`}>{item.tag}</span>
                <p className="mt-4 leading-7">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Places: the route line with notes. */}
        <section id="places" className="wrap border-t border-rule py-14 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.route.title}</h2>
          <p className="mt-2 max-w-xl text-muted">{t.route.lead}</p>
          <div className="mt-8 max-w-2xl">
            <RouteList locale={locale} />
          </div>
        </section>

        {/* Checklist before a visit. */}
        <section className="wrap border-t border-rule py-14 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.checklist.title}</h2>
          <ol className="mt-8 grid max-w-3xl gap-5">
            {t.checklist.items.map((item) => (
              <li key={item} className="flex gap-4 leading-7">
                <span className="mt-[0.5rem] size-2 shrink-0 rounded-full bg-tidal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Primary action, repeated once at the end. */}
        <section className="bg-tidal text-paper">
          <div className="wrap flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.cta.title}</h2>
              <p className="mt-2 max-w-xl text-paper/85">{t.cta.lead}</p>
            </div>
            <a href={whatsappLink(locale)} className="btn btn-primary shrink-0" target="_blank" rel="noopener noreferrer">
              {t.cta.button}
            </a>
          </div>
        </section>
      </main>

      <footer className="wrap py-10 text-sm leading-6 text-muted">
        <p>{t.footer.draft}</p>
      </footer>
    </div>
  );
}
