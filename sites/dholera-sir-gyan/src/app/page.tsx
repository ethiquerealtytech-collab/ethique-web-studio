import Image from "next/image";
import { EnquireForm } from "@/components/EnquireForm";
import { Reveal } from "@/components/Reveal";

const WA = "918595111222";
const PHONE_DISPLAY = "+91 85951 11222";
const EMAIL = "info@ethiquerealty.com";
const CONTACT = "Ashish JP";

const learn = [
  "What Dholera SIR is, in plain terms",
  "How master planning and infrastructure fit the story",
  "Documents and checks that come before any deal talk",
  "Common myths vs what can actually be verified",
  "How these free sessions work and who they suit",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://dholerasirgyan.com/#org",
      name: "Dholera SIR Gyan",
      url: "https://dholerasirgyan.com",
      email: EMAIL,
      telephone: "+918595111222",
      sameAs: [`https://wa.me/${WA}`],
    },
    {
      "@type": "WebSite",
      "@id": "https://dholerasirgyan.com/#website",
      url: "https://dholerasirgyan.com",
      name: "Dholera SIR Gyan",
      publisher: { "@id": "https://dholerasirgyan.com/#org" },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://dholerasirgyan.com/#webpage",
      url: "https://dholerasirgyan.com",
      name: "Dholera SIR Gyan | Know Dholera SIR before you decide",
      isPartOf: { "@id": "https://dholerasirgyan.com/#website" },
      about: { "@id": "https://dholerasirgyan.com/#org" },
      description:
        "Free live online sessions on Dholera Special Investment Region — plain language, clear context, no plot pitch.",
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

      <header className="fixed inset-x-0 top-0 z-40 border-b border-paper/10 bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-paper md:text-xl"
          >
            DHOLERA SIR GYAN
          </a>
          <nav className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/75 md:flex">
            <a href="#sessions" className="hover:text-signal-soft">
              Sessions
            </a>
            <a href="#learn" className="hover:text-signal-soft">
              Learn
            </a>
            <a
              href="#enquire"
              className="border border-signal/80 px-4 py-2 text-signal transition hover:bg-signal hover:text-paper"
            >
              Enquire
            </a>
          </nav>
          <a
            href={`https://wa.me/${WA}`}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal md:hidden"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative min-h-[100svh] overflow-hidden bg-ink text-paper">
          <div aria-hidden className="absolute inset-0">
            <Image
              src="/hero-dholera-sir.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="hero-kenburns object-cover object-center"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(105deg,rgba(18,21,26,0.92)_0%,rgba(18,21,26,0.72)_48%,rgba(30,83,96,0.35)_100%)]"
          />
          <div aria-hidden className="hero-grid absolute inset-0 opacity-80" />
          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
            <div className="anim-rise max-w-2xl">
              <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
                DHOLERA
                <br />
                SIR GYAN
              </h1>
              <p className="anim-rise anim-rise-delay-1 mt-5 max-w-lg font-display text-xl font-semibold leading-snug text-paper/90 md:text-2xl">
                Know Dholera SIR before you decide anything.
              </p>
              <p className="anim-rise anim-rise-delay-1 mt-4 max-w-md text-base leading-relaxed text-paper/75 md:text-lg">
                Free live online sessions on Dholera Special Investment Region —
                plain language, clear context, no plot pitch.
              </p>
              <div className="anim-rise anim-rise-delay-2 mt-8 flex flex-wrap gap-3">
                <a
                  href="#enquire"
                  className="bg-signal px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-paper uppercase transition hover:bg-signal-soft"
                >
                  Join a session
                </a>
                <a
                  href={`https://wa.me/${WA}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-paper/35 px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-paper uppercase transition hover:border-signal hover:text-signal"
                >
                  WhatsApp Ashish
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-ink/10 bg-paper-deep">
          <div className="mx-auto grid max-w-6xl gap-px md:grid-cols-3">
            {[
              { label: "Focus", value: "Dholera SIR" },
              { label: "Format", value: "Free live online" },
              { label: "Approach", value: "Clarity before land talk" },
            ].map((item) => (
              <div key={item.label} className="bg-paper px-5 py-7 md:px-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink md:text-[1.65rem]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="sessions" className="bg-paper px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                Free live sessions
              </p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
                Sit in. Ask. Leave with clearer ground.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70">
                Ashish JP hosts free live online sessions on Dholera SIR for
                people who want orientation, not a brochure dump. You get the
                basics that matter — planning context, how to read claims, and
                what to check before any land conversation. Session timing is
                shared on WhatsApp after you enquire.
              </p>
            </Reveal>
          </div>
        </section>

        <section
          id="learn"
          className="bg-teal-deep px-5 py-20 text-paper md:px-8 md:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal-soft">
                What sessions cover
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
                Honest basics. Nothing inflated.
              </h2>
            </Reveal>
            <ul className="space-y-0 border-t border-paper/15">
              {learn.map((item, i) => (
                <Reveal
                  key={item}
                  as="li"
                  delayMs={i * 70}
                  className="flex gap-4 border-b border-paper/15 py-4 text-[15px] leading-snug text-paper/88"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-signal" />
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="enquire"
          className="bg-ink px-5 py-20 text-paper md:px-8 md:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
                Enquire
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
                Want the next session?
              </h2>
              <p className="mt-5 max-w-md text-paper/70">
                Send a short note. We reply on WhatsApp or email and help you
                join.
              </p>
              <div className="mt-10 space-y-3 font-mono text-sm tracking-wide text-paper/85">
                <p>
                  <a className="hover:text-signal" href={`tel:+${WA}`}>
                    {PHONE_DISPLAY}
                  </a>
                </p>
                <p>
                  <a className="hover:text-signal" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>
                </p>
                <p className="text-paper/50">Contact · {CONTACT}</p>
              </div>
            </Reveal>
            <Reveal delayMs={120}>
              <EnquireForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-paper/10 bg-ink px-5 py-10 text-paper/55 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-paper">
              Dholera SIR Gyan
            </p>
            <p className="mt-1 max-w-sm text-sm text-paper/60">
              Gyan on Dholera SIR — free, live, and straight.
            </p>
          </div>
          <p className="text-sm">© 2026</p>
        </div>
      </footer>

      <a
        href={`https://wa.me/${WA}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 bg-teal px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper shadow-lg transition hover:bg-teal-deep"
      >
        WhatsApp
      </a>
    </>
  );
}
