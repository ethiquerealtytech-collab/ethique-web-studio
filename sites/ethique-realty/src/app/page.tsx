import Image from "next/image";
import Link from "next/link";
import { EnquireForm } from "@/components/EnquireForm";
import { HeroBrand } from "@/components/HeroBrand";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { StaggerReveal } from "@/components/StaggerReveal";
import { TrustStrip } from "@/components/TrustStrip";
import { HandBullet } from "@/components/HandBullet";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { placeSlides } from "@/data/places";

const whyDholera = [
  "India’s first DMIC-backed smart city corridor",
  "Greenfield SIR planned at about 920 sq km scale",
  "IGBC Platinum green-city positioning",
  "Upcoming international airport + port vicinity",
  "Semiconductor & manufacturing growth zone",
  "About 109 km from Ahmedabad - near Bhavnagar & Vadodara too",
];

const locationPoints = [
  {
    title: "Gujarat corridor",
    copy: "Dholera SIR sits in Gujarat with road links toward Ahmedabad, Bhavnagar, Vadodara, and Rajkot - a logistics-friendly belt, not a remote plot story.",
  },
  {
    title: "How the city is run",
    copy: "Development is steered through DICDL - a SPV between the Centre (NICDIT) and Gujarat (DSIRDA) - with town-planning schemes shaping industrial and residential land.",
  },
  {
    title: "What is activating first",
    copy: "TP schemes cover hundreds of square kilometres; an activation zone is where early industrial and residential uses are meant to land first. We walk that context on site visits.",
  },
  {
    title: "Infra to watch",
    copy: "Expressway, airport works, freight links, and civic anchors are unfolding at different speeds. We separate what is live from what is still on the roadmap.",
  },
];

const whyEthique = [
  "Straight talk on title, paperwork, and risk - before any parcel shortlist",
  "Guided site visits so infrastructure claims meet the ground",
  "Investor-first advice, not inventory pressure",
  "One point of contact owns your thread from WhatsApp to registration",
  "WhatsApp-first support for NRI and local buyers",
  "Built for long-term Dholera relationships, not one-off brochure closes",
];

const offerings = [
  {
    title: "Residential plots",
    copy: "Township-adjacent parcels for home builders and patient holders who want living infrastructure - not just a pin on a map.",
  },
  {
    title: "Investment parcels",
    copy: "Larger holdings near growth and logistics corridors, sized for portfolio allocation with clear paperwork discipline.",
  },
  {
    title: "Guided acquisition",
    copy: "From first enquiry through verification and registration - one team, one thread, no hand-off fog.",
  },
];

const steps = [
  {
    title: "Enquire",
    copy: "Share budget, timeline, and preferred plot size on WhatsApp.",
  },
  {
    title: "Site visit",
    copy: "Walk the land and the infra context with our team on ground.",
  },
  {
    title: "Verify",
    copy: "Review title papers and project documentation before you commit.",
  },
  {
    title: "Plan",
    copy: "Lock a payment structure that fits your cash flow.",
  },
  {
    title: "Register",
    copy: "Complete registration with guided support through the finish.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": "https://ethiquerealty.com/#org",
      name: "Ethique Realty",
      url: "https://ethiquerealty.com",
      email: "info@ethiquerealty.com",
      telephone: "+918595111222",
      areaServed: {
        "@type": "Place",
        name: "Dholera Special Investment Region, Gujarat, India",
      },
      sameAs: ["https://ethiqueinfra.com", "https://wa.me/918595111222"],
      description:
        "Land advisory for Dholera Smart City - verified documentation, guided site visits, and ethical investment support.",
    },
    {
      "@type": "WebSite",
      "@id": "https://ethiquerealty.com/#website",
      url: "https://ethiquerealty.com",
      name: "Ethique Realty",
      publisher: { "@id": "https://ethiquerealty.com/#org" },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://ethiquerealty.com/#webpage",
      url: "https://ethiquerealty.com",
      name: "Ethique Realty | Your Ethical Partner",
      isPartOf: { "@id": "https://ethiquerealty.com/#website" },
      about: { "@id": "https://ethiquerealty.com/#org" },
      description:
        "Premium land advisory for Dholera Smart City with clear paperwork guidance and site visits before you commit.",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader locale="en" />

      <main id="top">
        <section className="grain relative min-h-[100svh] overflow-hidden bg-forest text-cream">
          <HeroBackdrop />
          <HeroBrand locale="en" />
        </section>

        <TrustStrip />
        <div className="section-rule" aria-hidden />

        {/* Manifesto: corner-framed ledger */}
        <section id="about" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal variant="soft-blur">
              <p className="chapter-mark">How we work</p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.1] text-forest md:text-6xl">
                Understand Dholera before you buy. Papers first, ground next.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:items-start">
              <Reveal variant="slide-start">
                <p className="max-w-xl text-base leading-relaxed text-forest/75">
                  Ethique Realty advises buyers and investors around Dholera SIR
                  with a simple standard: verified documentation, a site visit
                  before commitment, and no pressure theatre. We explain the
                  corridor as it is: what is live, what is planned, and what
                  still needs a walk on ground.
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-forest/75">
                  From the first WhatsApp note through registration support, one
                  team owns the thread. That is how we work in Dholera.
                </p>
              </Reveal>
              <Reveal delayMs={140} variant="slide-end">
                <aside className="corner-frame bg-beige">
                  <p className="font-display text-3xl leading-snug text-cognac md:text-4xl">
                    Clear advice. No brochure pressure.
                  </p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-forest/45">
                    Dholera Smart City, Gujarat
                  </p>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Places filmstrip */}
        <section id="places" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal variant="soft-blur">
              <p className="chapter-mark !text-cognac-soft">
                <span className="text-cognac-soft">Corridor in view</span>
              </p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight md:text-5xl">
                Anchors shaping how the city comes online.
              </h2>
              <p className="mt-5 max-w-2xl text-cream/70">
                Scroll the filmstrip: expressway, airport, civic works,
                industry, heritage, port. Open any place for a plain-English
                note on what we walk when separating live infra from the roadmap.
              </p>
            </Reveal>
          </div>
          <StaggerReveal className="filmstrip mx-auto mt-12 max-w-6xl" from="start" variant="soft-scale">
            {placeSlides.map((place) => (
              <Link
                key={place.slug}
                href={`/stories/${place.slug}`}
                data-stagger-item
                className="filmstrip-card group relative min-h-[280px] overflow-hidden md:min-h-[320px]"
              >
                <Image
                  src={place.image}
                  alt={place.title}
                  fill
                  sizes="320px"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cognac-soft">
                    {place.cue}
                  </p>
                  <p className="mt-1 font-display text-2xl leading-snug">
                    {place.title}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/0 transition group-hover:text-cognac-soft">
                    Read note
                  </p>
                </div>
              </Link>
            ))}
          </StaggerReveal>
        </section>

        {/* Ground chapter */}
        <div className="section-rule" aria-hidden />
        <section id="corridor" className="section-warm px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal variant="rise">
              <p className="chapter-mark">The ground</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight text-forest md:text-5xl">
                A greenfield city still building its spine.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-forest/70">
                Dholera SIR is planned for industry and living at scale.
                Activation is unfolding, not a finished metro suburb.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <ul className="space-y-0">
                {whyDholera.map((item, i) => (
                  <Reveal
                    key={item}
                    as="li"
                    variant="slide-start"
                    delayMs={i * 60}
                    className="border-b border-forest/10 py-3.5 last:border-b-0"
                  >
                    <HandBullet
                      iconClassName="mt-0.5 h-4 w-4 shrink-0 text-cognac"
                      textClassName="text-[15px] leading-snug text-forest/85"
                    >
                      {item}
                    </HandBullet>
                  </Reveal>
                ))}
              </ul>
              <div className="grid gap-6 sm:grid-cols-2">
                {locationPoints.map((item, i) => (
                  <Reveal key={item.title} variant="soft-scale" delayMs={i * 70}>
                    <div className="h-full bg-cream px-5 py-6">
                      <h3 className="font-display text-2xl text-cognac">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-forest/70">
                        {item.copy}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="cargo"
          className="relative overflow-hidden bg-ink px-5 py-24 text-cream md:px-8 md:py-32"
        >
          <div aria-hidden className="absolute inset-0">
            <Image
              src="/place-cargo.jpg"
              alt=""
              fill
              sizes="100vw"
              className="hero-kenburns object-cover object-center opacity-35"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,35,25,0.92)_0%,rgba(107,74,47,0.35)_55%,rgba(11,35,25,0.7)_100%)]"
          />
          <div className="relative z-10 mx-auto max-w-6xl">
            <Reveal variant="soft-blur">
              <p className="chapter-mark !text-cognac-soft">Freight</p>
              <h2 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] md:text-6xl">
                Bheemnath Railway Cargo Junction
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
                Linked to the Western Freight Corridor, a cargo rail anchor that
                strengthens reach toward Gujarat cities and ports. This is the
                scale behind patient industrial and logistics-land decisions in
                the Dholera belt.
              </p>
            </Reveal>
            <StaggerReveal
              className="mt-12 grid gap-6 border-t border-cognac/30 pt-10 md:grid-cols-3"
              from="start"
              variant="fade"
            >
              {[
                "Western Freight Corridor linkage",
                "Rail cargo access for industry",
                "Reach toward Gujarat cities & ports",
              ].map((line) => (
                <div key={line} data-stagger-item>
                  <HandBullet
                    iconClassName="mt-1.5 h-5 w-5 shrink-0 text-cognac-soft"
                    textClassName="font-display text-2xl text-cream/90"
                  >
                    {line}
                  </HandBullet>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </section>

        <section id="logistics" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-3xl">
            <Reveal variant="rise">
              <p className="chapter-mark">Logistics</p>
              <h2 className="mt-5 font-display text-4xl leading-tight text-forest md:text-5xl">
                Cargo hub forming inside DSIR: TP-3C.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-forest/70">
                Warehouses and logistics capacity are coming up in TP-3C. For
                holdings nearby, that is part of why location and timing matter,
                not a side note in a brochure.
              </p>
              <p className="mt-4 text-base leading-relaxed text-forest/70">
                On a site visit we map what is already active versus what is
                still on the plan, so cargo stories stay grounded.
              </p>
            </Reveal>
          </div>
        </section>

        <div className="section-rule" aria-hidden />
        <section
          id="ethique"
          className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal variant="rise">
              <p className="chapter-mark !text-cream/80">Why Ethique</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
                Your ethical partner, not another brochure factory.
              </h2>
            </Reveal>
            <StaggerReveal className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2" variant="rise">
              {whyEthique.map((item) => (
                <div key={item} data-stagger-item>
                  <HandBullet
                    iconClassName="mt-0.5 h-4 w-4 shrink-0 text-cognac-soft"
                    textClassName="text-[15px] leading-relaxed text-cream/80"
                  >
                    {item}
                  </HandBullet>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </section>

        <section className="bg-beige px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal variant="soft-blur">
              <p className="chapter-mark">Acquire</p>
              <h2 className="mt-5 font-display text-4xl text-forest md:text-5xl">
                What we help you secure
              </h2>
            </Reveal>
            <StaggerReveal className="mt-12 space-y-4" variant="soft-scale">
              {offerings.map((item) => (
                <div
                  key={item.title}
                  data-stagger-item
                  className="grid gap-3 bg-cream px-6 py-8 md:grid-cols-[minmax(0,1fr)_1.2fr] md:items-baseline md:gap-12 md:px-8"
                >
                  <h3 className="font-display text-3xl text-cognac md:text-4xl">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-forest/70">
                    {item.copy}
                  </p>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </section>

        <div className="section-rule" aria-hidden />
        {/* Vertical path */}
        <section id="path" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-3xl">
            <Reveal variant="rise">
              <p className="chapter-mark">The path</p>
              <h2 className="mt-5 font-display text-4xl text-forest md:text-5xl">
                From first note to registration
              </h2>
            </Reveal>
            <StaggerReveal
              as="ol"
              className="process-rail mt-14 space-y-0"
              variant="rise"
            >
              {steps.map((step) => (
                <li
                  key={step.title}
                  data-stagger-item
                  className="pb-10 last:pb-0"
                >
                  <div className="flex items-center gap-4">
                    <span aria-hidden className="process-dot" />
                    <h3 className="font-display text-2xl leading-none text-forest md:text-3xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-md pl-7 text-sm leading-relaxed text-forest/65 md:text-[15px]">
                    {step.copy}
                  </p>
                </li>
              ))}
            </StaggerReveal>
          </div>
        </section>

        <section id="enquire" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <Reveal variant="rise">
              <p className="chapter-mark !text-cognac-soft">Enquire</p>
              <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
                Ready for a site visit?
              </h2>
              <p className="mt-5 max-w-md text-cream/70">
                Tell us what you&apos;re looking for. We reply on WhatsApp and
                help you plan the next step, including which infra is live near
                the parcels you shortlist.
              </p>
              <div className="mt-10 space-y-3 font-mono text-sm tracking-wide text-cream/85">
                <p>
                  <a className="hover:text-cognac-soft" href="tel:+918595111222">
                    +91 85951 11222
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-cognac-soft"
                    href="mailto:info@ethiquerealty.com"
                  >
                    info@ethiquerealty.com
                  </a>
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={120} variant="soft-scale">
              <div className="border border-cognac/40 bg-forest-mid/30 p-6 md:p-8">
                <EnquireForm locale="en" />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-cognac/20 bg-ink px-5 py-10 text-cream/60 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl tracking-wide text-cream">
              Ethique Realty
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cognac-soft">
              Your ethical partner
            </p>
          </div>
          <p className="text-sm">
            ethiquerealty.com / ethiqueinfra.com / © 2026
          </p>
        </div>
      </footer>

      <WhatsAppFab />
    </>
  );
}
