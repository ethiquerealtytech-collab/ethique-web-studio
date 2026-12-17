import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SkipToContent } from "@/components/SkipToContent";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { researchSites } from "@/data/researchSites";
import { siteConfig } from "@/lib/site";

const title = "Dholera research by Ethique Realty";
const description =
  "Free Dholera research sites run by the Ethique Realty team: facts, maps, news, fraud checks and price data, each with sources.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Ethique Realty` },
  description,
  alternates: { canonical: "/research" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.localeDefault,
    url: `${siteConfig.url}/research`,
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export default function ResearchPage() {
  const live = researchSites.filter((s) => s.live);
  const soon = researchSites.filter((s) => !s.live);

  return (
    <>
      <SkipToContent />
      <header className="border-b border-cream/10 bg-forest">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link href="/" className="relative h-9 w-32 md:h-10 md:w-40">
            <Image
              src="/logo-dark.png"
              alt="Ethique Realty - Dholera land advisory"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>
          <a
            href={`tel:${siteConfig.phoneE164}`}
            className="inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.14em] text-cognac-soft hover:text-cream"
          >
            Call
          </a>
        </div>
      </header>

      <main id="main" className="bg-cream text-ink">
        <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cognac">
            Research
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-forest md:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-forest/75">
            Our team runs these free sites to help people check Dholera before
            they buy. Every fact on them has an official source and a date. We
            also sell plots in Dholera, so we say so on every site.
          </p>

          <div className="gold-rule my-10 max-w-xs" />

          <h2 className="font-display text-2xl text-forest">Open now</h2>
          <ul className="mt-6 space-y-6">
            {live.map((s) => (
              <li key={s.name} className="border-b border-forest/10 pb-6">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  className="font-display text-xl text-forest underline-offset-4 hover:text-cognac hover:underline"
                >
                  {s.name}
                </a>
                <p className="mt-1 text-forest/70">{s.job}</p>
                <p className="mt-1 font-mono text-[11px] text-forest/45">
                  {s.url.replace("https://", "")}
                </p>
              </li>
            ))}
          </ul>

          {soon.length > 0 ? (
            <>
              <h2 className="mt-14 font-display text-2xl text-forest">
                Coming soon
              </h2>
              <ul className="mt-6 space-y-4">
                {soon.map((s) => (
                  <li key={s.name}>
                    <p className="font-semibold text-forest/85">{s.name}</p>
                    <p className="text-forest/65">{s.job}</p>
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          <div className="mt-16 border-t border-forest/15 pt-10">
            <p className="font-display text-2xl text-forest">
              Want to check a plot with us?
            </p>
            <p className="mt-3 max-w-xl text-forest/70">
              Send the plot details on WhatsApp. We check the papers first and
              tell you plainly what we find.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cognac px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-cream uppercase transition hover:bg-cognac-soft"
              >
                WhatsApp
              </a>
              <Link
                href="/"
                className="border border-forest/30 px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-forest uppercase transition hover:border-cognac hover:text-cognac"
              >
                Ethique Realty home
              </Link>
            </div>
          </div>
        </div>
      </main>
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="wa-fab"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
