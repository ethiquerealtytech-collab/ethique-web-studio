import Image from "next/image";
import { EnquireForm } from "@/components/EnquireForm";
import { Reveal } from "@/components/Reveal";
import { TrustStrip } from "@/components/TrustStrip";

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
    copy: "Market plans point to airport connectivity, freight-corridor logistics, and spine links toward megacities. We separate what is live from what is still on the roadmap.",
  },
];

const whyEthique = [
  "Straight talk on title, paperwork, and risk",
  "Site visits before commitment",
  "Investor-first guidance, not hard sell",
  "Single point of contact - clear ownership on every enquiry",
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

const places = [
  { title: "Diamond Circle", image: "/place-civic.jpg", span: "md:col-span-2" },
  { title: "Ahmedabad–Dholera Expressway", image: "/place-expressway.jpg", span: "md:col-span-2" },
  { title: "Dholera International Airport", image: "/place-airport.jpg", span: "" },
  { title: "Multi-bed hospital, Dholera", image: "/place-civic.jpg", span: "" },
  { title: "Schools in Dholera", image: "/place-civic.jpg", span: "" },
  { title: "Industries inside DSIR", image: "/place-industry.jpg", span: "md:col-span-2" },
  { title: "Dholera Master Plan", image: "/place-plan.jpg", span: "" },
  { title: "River Front", image: "/place-river.jpg", span: "" },
  { title: "National Maritime Heritage Complex, Lothal", image: "/place-river.jpg", span: "md:col-span-2" },
  { title: "Bhavnagar Port", image: "/place-port.jpg", span: "md:col-span-2" },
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
      sameAs: [
        "https://ethiqueinfra.com",
        "https://wa.me/918595111222",
      ],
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

      <header className="fixed inset-x-0 top-0 z-40 border-b border-cream/10 bg-forest/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
          <a href="#top" className="relative h-10 w-36 md:h-12 md:w-44">
            <Image
              src="/logo-dark.png"
              alt="Ethique Realty"
              fill
              className="object-contain object-left"
              priority
            />
          </a>
          <nav className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/80 lg:flex">
            <a href="#about" className="hover:text-gold-soft">
              About
            </a>
            <a href="#dholera" className="hover:text-gold-soft">
              Dholera
            </a>
            <a href="#places" className="hover:text-gold-soft">
              Places
            </a>
            <a href="#cargo" className="hover:text-gold-soft">
              Cargo
            </a>
            <a href="#process" className="hover:text-gold-soft">
              Process
            </a>
            <a href="/hi" className="text-gold-soft hover:text-gold">
              हिं
            </a>
            <a
              href="#enquire"
              className="border border-gold/70 px-4 py-2 text-gold transition hover:bg-gold hover:text-forest"
            >
              Enquire
            </a>
          </nav>
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="/hi"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold-soft"
            >
              हिं
            </a>
            <a
              href="tel:+918595111222"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold"
            >
              Call
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="grain relative min-h-[100svh] overflow-hidden bg-forest text-cream">
          <div aria-hidden className="absolute inset-0">
            <Image
              src="/hero-dholera.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="hero-kenburns object-cover object-center"
            />
          </div>
          <div
            aria-hidden
            className="hero-veil absolute inset-0 bg-[linear-gradient(105deg,rgba(11,35,25,0.88)_0%,rgba(15,51,38,0.72)_42%,rgba(15,51,38,0.45)_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(184,146,74,0.12),transparent_50%)]"
          />
          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
            <div className="anim-rise max-w-xl">
              <div className="relative mb-8 h-24 w-64 md:h-28 md:w-80">
                <Image
                  src="/logo-dark.png"
                  alt="Ethique Realty - Your Ethical Partner"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
              <p className="anim-rise anim-rise-delay-1 max-w-md font-sans text-base leading-relaxed text-cream/85 md:text-lg">
                Land advisory for Dholera Smart City - verified papers, honest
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
                  className="border border-cream/40 px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-cream uppercase transition hover:border-gold hover:text-gold"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <TrustStrip />

        <section id="about" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                About us
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
                Ethique Realty - built for clear Dholera decisions.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/75">
                We advise buyers and investors on land around Dholera SIR with a
                simple standard: papers first, site visit before commitment, and
                no pressure theatre. Ethique exists so the corridor story is
                explained honestly - what is live, what is planned, and what
                still needs verification on ground.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-forest/75">
                From first WhatsApp note to registration support, one team owns
                the thread. That is the Ethique way of working in Dholera.
              </p>
            </Reveal>
            <Reveal delayMs={120}>
              <div className="border-l border-gold/60 pl-6 md:pl-8">
                <p className="font-display text-3xl leading-snug text-forest md:text-4xl">
                  Ethical counsel over brochure volume.
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-forest/45">
                  Dholera Smart City · Gujarat
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="dholera" className="bg-cream-deep px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Why Dholera
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
                A greenfield smart city with long runway.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-forest/70">
                Dholera SIR is a Gujarat greenfield city planned for industry and
                living at scale - with activation still unfolding, not a finished
                metro suburb.
              </p>
            </Reveal>
            <ul className="space-y-0 border-t border-forest/15">
              {whyDholera.map((item, i) => (
                <Reveal
                  key={item}
                  as="li"
                  delayMs={i * 70}
                  className="flex gap-4 border-b border-forest/15 py-4 text-[15px] leading-snug text-forest/85"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-gold" />
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="location" className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Location
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-forest md:text-5xl">
                Where Dholera sits - and what that means for you.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-forest/70">
                Straight geography and governance context before any brochure talk.
                We use this on every site visit.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {locationPoints.map((item, i) => (
                <Reveal key={item.title} delayMs={i * 80}>
                  <div className="border-t border-forest/15 pt-6">
                    <h3 className="font-display text-2xl text-forest">{item.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-forest/70">
                      {item.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="places" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Around the corridor
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-5xl">
                Places that shape the Dholera story.
              </h2>
              <p className="mt-5 max-w-2xl text-cream/70">
                Context imagery for the anchors we discuss on site visits  - 
                expressway, airport, civic infra, industry, heritage, and ports.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              {places.map((place, i) => (
                <Reveal
                  key={`${place.title}-${i}`}
                  delayMs={i * 60}
                  className={`place-tile group relative min-h-[220px] overflow-hidden ${place.span}`}
                >
                  <Image
                    src={place.image}
                    alt={place.title}
                    fill
                    sizes="(max-width:768px) 100vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/25 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-4 font-display text-xl leading-snug md:text-2xl">
                    {place.title}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="cargo" className="relative overflow-hidden bg-ink px-5 py-24 text-cream md:px-8 md:py-32">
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
            className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,35,25,0.94)_0%,rgba(11,35,25,0.82)_55%,rgba(11,35,25,0.55)_100%)]"
          />
          <div className="relative z-10 mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Freight spine
              </p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] md:text-6xl">
                Bheemnath Railway Cargo Junction
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
                Linked to the Western Freight Corridor - a cargo rail anchor that
                strengthens connectivity with major cities and ports across
                Gujarat. This is the scale story behind patient industrial and
                logistics-land decisions in the Dholera belt.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 border-t border-cream/15 pt-10 md:grid-cols-3">
              {[
                "Western Freight Corridor linkage",
                "Rail cargo access for industry",
                "Reach toward Gujarat cities & ports",
              ].map((line, i) => (
                <Reveal key={line} delayMs={i * 100}>
                  <p className="border-l border-gold/50 pl-4 font-display text-2xl text-cream/90">
                    {line}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="logistics" className="bg-cream-deep px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-16">
            <Reveal>
              <div className="relative min-h-[320px] overflow-hidden md:min-h-[420px]">
                <Image
                  src="/place-industry.jpg"
                  alt="Industry warehouses and logistics context inside DSIR"
                  fill
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delayMs={100}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Logistics & warehouses
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
                Cargo hub forming inside DSIR - TP-3C.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-forest/70">
                Industry warehouses and logistics capacity are being developed in
                TP-3C. For holdings nearby, this is not a side note - it is part
                of why location and timing matter when you shortlist parcels with
                Ethique.
              </p>
              <p className="mt-4 text-base leading-relaxed text-forest/70">
                On a site visit we map what is already active versus what is still
                on the plan, so warehouse and cargo stories stay grounded.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="ethique" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Why Ethique
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
                Your ethical partner - not another brochure factory.
              </h2>
              <div className="gold-rule my-10 max-w-xs" />
            </Reveal>
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              {whyEthique.map((item, i) => (
                <Reveal key={item} delayMs={i * 80}>
                  <p className="border-l border-gold/50 pl-5 text-[15px] leading-relaxed text-cream/80">
                    {item}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                Offerings
              </p>
              <h2 className="mt-4 font-display text-4xl text-forest md:text-5xl">
                What we help you acquire
              </h2>
            </Reveal>
            <div className="mt-12 divide-y divide-forest/15 border-y border-forest/15">
              {offerings.map((item, i) => (
                <Reveal key={item.title} delayMs={i * 90}>
                  <div className="grid gap-3 py-8 md:grid-cols-[8rem_1fr_1.2fr] md:items-baseline md:gap-8">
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
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="bg-cream-deep px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                How to buy
              </p>
              <h2 className="mt-4 font-display text-4xl text-forest md:text-5xl">
                Five clear steps
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-4">
              {steps.map((step, i) => (
                <Reveal key={step.n} as="li" delayMs={i * 100} className="relative">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-gold">
                    {step.n}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest/65">
                    {step.copy}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="enquire" className="bg-forest px-5 py-20 text-cream md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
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
              </div>
            </Reveal>
            <Reveal delayMs={120}>
              <EnquireForm />
            </Reveal>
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
            ethiquerealty.com · ethiqueinfra.com · © 2026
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
