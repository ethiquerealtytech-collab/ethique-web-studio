import Image from "next/image";
import { EnquireForm } from "@/components/EnquireForm";
import { TrustStrip } from "@/components/TrustStrip";

const whyDholera = [
  "India’s first DMIC-backed smart city corridor",
  "IGBC Platinum green-city positioning",
  "Upcoming international airport connectivity",
  "Semiconductor & manufacturing growth zone",
  "About 109 km from Ahmedabad",
  "Clear planning for residential + industrial land",
];

const whyEthique = [
  "Straight talk on title, paperwork, and risk",
  "Site visits before commitment",
  "Investor-first guidance, not hard sell",
  "Single point of contact with Ashish JP",
  "WhatsApp-first support for NRI & local buyers",
  "Built for long-term Dholera relationships",
];

const offerings = [
  {
    title: "Residential plots",
    copy: "Township-adjacent parcels sized for home builders and patient investors.",
  },
  {
    title: "Investment parcels",
    copy: "Larger holdings near growth corridors for portfolio allocation.",
  },
  {
    title: "Guided acquisition",
    copy: "From first enquiry to registration support, with document discipline.",
  },
];

const steps = [
  { n: "01", title: "Enquire", copy: "Share budget, timeline, and preferred plot size." },
  { n: "02", title: "Site visit", copy: "Walk the land with our team on ground." },
  { n: "03", title: "Verify", copy: "Review title papers and project documentation." },
  { n: "04", title: "Plan", copy: "Lock payment structure that fits your cash flow." },
  { n: "05", title: "Register", copy: "Complete registration with guided support." },
];

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-cream/10 bg-forest/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
          <a href="#top" className="relative h-10 w-36 md:h-12 md:w-44">
            <Image
              src="/logo-dark-solid.jpg"
              alt="Ethique Realty"
              fill
              className="object-contain object-left"
              priority
            />
          </a>
          <nav className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/80 md:flex">
            <a href="#dholera" className="hover:text-gold-soft">
              Dholera
            </a>
            <a href="#ethique" className="hover:text-gold-soft">
              Ethique
            </a>
            <a href="#process" className="hover:text-gold-soft">
              Process
            </a>
            <a
              href="#enquire"
              className="border border-gold/70 px-4 py-2 text-gold transition hover:bg-gold hover:text-forest"
            >
              Enquire
            </a>
          </nav>
          <a
            href="tel:+918595111222"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold md:hidden"
          >
            Call
          </a>
        </div>
      </header>

      <main id="top">
        <section className="grain relative min-h-[100svh] overflow-hidden bg-forest text-cream">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,#1d4d38_0%,transparent_45%),radial-gradient(ellipse_at_80%_70%,#0a1f17_0%,#0f3326_55%)]"
          />
          <div
            aria-hidden
            className="absolute -right-24 top-24 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl"
          />
          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
            <div className="anim-rise max-w-xl">
              <div className="relative mb-8 h-24 w-64 md:h-28 md:w-80">
                <Image
                  src="/logo-dark-solid.jpg"
                  alt="Ethique Realty — Your Ethical Partner"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
              <p className="anim-rise anim-rise-delay-1 max-w-md font-sans text-base leading-relaxed text-cream/80 md:text-lg">
                Land advisory for Dholera Smart City — clear titles, honest
                counsel, and site visits before you commit.
              </p>
              <div className="anim-rise anim-rise-delay-2 mt-8 flex flex-wrap gap-3">
                <a
                  href="#enquire"
                  className="bg-gold px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-forest uppercase transition hover:bg-gold-soft"
                >
                  Enquire now
                </a>
                <a
                  href="https://wa.me/918595111222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-cream/30 px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-cream uppercase transition hover:border-gold hover:text-gold"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <TrustStrip />

        <section id="dholera" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Why Dholera
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
                A greenfield smart city with long runway.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-forest/70">
                Dholera Smart City is shaped for manufacturing, logistics, and
                residential growth — with infrastructure still compounding.
              </p>
            </div>
            <ul className="space-y-0 border-t border-forest/15">
              {whyDholera.map((item) => (
                <li
                  key={item}
                  className="flex gap-4 border-b border-forest/15 py-4 text-[15px] leading-snug text-forest/85"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="ethique" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
              Why Ethique
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
              Your ethical partner — not another brochure factory.
            </h2>
            <div className="gold-rule my-10 max-w-xs" />
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              {whyEthique.map((item) => (
                <p
                  key={item}
                  className="border-l border-gold/50 pl-5 text-[15px] leading-relaxed text-cream/80"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
              Offerings
            </p>
            <h2 className="mt-4 font-display text-4xl text-forest md:text-5xl">
              What we help you acquire
            </h2>
            <div className="mt-12 divide-y divide-forest/15 border-y border-forest/15">
              {offerings.map((item, i) => (
                <div
                  key={item.title}
                  className="grid gap-3 py-8 md:grid-cols-[8rem_1fr_1.2fr] md:items-baseline md:gap-8"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl text-forest md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-forest/70">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="bg-cream-deep px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
              How to buy
            </p>
            <h2 className="mt-4 font-display text-4xl text-forest md:text-5xl">
              Five clear steps
            </h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-4">
              {steps.map((step) => (
                <li key={step.n} className="relative">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-gold">
                    {step.n}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest/65">
                    {step.copy}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="enquire" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Enquire
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
                Ready for a site visit?
              </h2>
              <p className="mt-5 max-w-md text-cream/70">
                Tell us what you&apos;re looking for. We reply on WhatsApp and
                help you plan the next step.
              </p>
              <div className="mt-10 space-y-3 font-mono text-sm tracking-wide text-cream/85">
                <p>
                  <a className="hover:text-gold" href="tel:+918595111222">
                    +91 85951 11222
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-gold"
                    href="mailto:info@ethiquerealty.com"
                  >
                    info@ethiquerealty.com
                  </a>
                </p>
                <p className="text-cream/55">Contact · Ashish JP</p>
              </div>
            </div>
            <EnquireForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-cream/10 bg-ink px-5 py-10 text-cream/60 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl tracking-wide text-cream">
              Ethique Realty
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em]">
              Your ethical partner
            </p>
          </div>
          <p className="text-sm">
            Registered office details coming soon · © 2026
          </p>
        </div>
      </footer>

      <a
        href="https://wa.me/918595111222"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 bg-[#1f6b45] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-cream shadow-lg transition hover:bg-[#258354]"
      >
        WhatsApp
      </a>
    </>
  );
}
