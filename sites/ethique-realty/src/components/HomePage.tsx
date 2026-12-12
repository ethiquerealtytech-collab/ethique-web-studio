import Image from "next/image";
import { EnquireForm } from "@/components/EnquireForm";
import { FaqSection } from "@/components/FaqSection";
import { HeroBrand } from "@/components/HeroBrand";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { JsonLd } from "@/components/JsonLd";
import { ContactDock } from "@/components/ContactDock";
import { PlaceReel } from "@/components/PlaceReel";
import { Reveal } from "@/components/Reveal";
import { WorkSteps } from "@/components/WorkSteps";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkipToContent } from "@/components/SkipToContent";
import { StaggerReveal } from "@/components/StaggerReveal";
import { TrustStrip } from "@/components/TrustStrip";
import { MasterPlan } from "@/components/MasterPlan";
import { CivicFilm } from "@/components/CivicFilm";
import { VisionBanner } from "@/components/VisionBanner";
import { HandBullet } from "@/components/HandBullet";
import { WebinarRegisterForm } from "@/components/WebinarRegisterForm";
import { getHomeCopy } from "@/data/homeCopy";
import { getV2Copy } from "@/data/v2Copy";
import { placeCopy, placeSlides } from "@/data/places";
import type { Locale } from "@/lib/locale";
import { getLocaleMeta } from "@/lib/locale";
import { SESSION } from "@/lib/session";
import { buildHomeJsonLd } from "@/lib/structuredData";

type Props = {
  locale: Locale;
};

export function HomePage({ locale }: Props) {
  const t = getHomeCopy(locale);
  const v2 = getV2Copy(locale);
  const meta = getLocaleMeta(locale);

  return (
    <>
      <JsonLd data={buildHomeJsonLd(locale)} />
      <SkipToContent label={t.skip} />
      <SiteHeader locale={locale} />

      <main id="main" lang={meta.bcp47}>
        <section className="grain relative min-h-[100svh] overflow-hidden bg-forest text-cream">
          <HeroBackdrop pauseLabel={t.pauseFilm} playLabel={t.playFilm} />
          <HeroBrand locale={locale} />
        </section>

        <TrustStrip locale={locale} />
        <div className="section-rule" aria-hidden />

        <section id="about" className="section bg-cream">
          <div className="section-wrap">
            <Reveal variant="soft-blur">
              <p className="chapter-mark">{t.aboutMark}</p>
              <h2 className="section-title max-w-3xl text-forest">
                {t.aboutTitle}
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:items-start">
              <Reveal variant="slide-start">
                <p className="max-w-xl text-base leading-relaxed text-forest/75">
                  {t.aboutP1}
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-forest/75">
                  {t.aboutP2}
                </p>
              </Reveal>
              <Reveal delayMs={140} variant="slide-end">
                <aside id="policies" className="corner-frame bg-beige">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-forest/45">
                    {t.policiesLabel}
                  </p>
                  <p className="mt-4 font-display text-3xl leading-snug text-cognac md:text-4xl">
                    {t.aboutAside}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-forest/75">
                    {t.policiesBody}
                  </p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-forest/45">
                    {t.aboutAsideSub}
                  </p>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        <WorkSteps
          title={t.workTitle}
          items={[
            { title: "Ethique Realty", copy: t.aboutAside, logo: "/logo-dark.png" },
            ...t.works.map((item, index) => ({
              ...item,
              logo: ["/logo-consulting.png", "/logo-development.png", "/logo-marketing.png"][index],
            })),
          ]}
        />

        <section id="industries" className="section section-warm">
          <div className="section-wrap">
            <Reveal variant="rise">
              <p className="chapter-mark">{t.industriesMark}</p>
              <h2 className="section-title max-w-3xl text-forest">
                {t.industriesTitle}
              </h2>
              <p className="mt-5 max-w-2xl text-forest/70">{t.industriesLead}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {t.industryHighlights.map((item) => (
                <div key={item.value} className="border border-cognac/25 bg-cream/70 px-6 py-7">
                  <p className="font-display text-3xl leading-tight text-cognac md:text-4xl">{item.value}</p>
                  <p className="mt-3 text-sm text-forest/70">{item.label}</p>
                </div>
              ))}
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {t.industries.map((item) => (
                <li key={item.title} className="border-t border-forest/15 pt-4">
                  <p className="font-display text-2xl text-forest">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-forest/70">{item.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="places" className="section bg-forest text-cream">
          <div className="section-wrap">
            <Reveal variant="soft-blur">
              <p className="chapter-mark !text-cognac-soft">
                <span className="text-cognac-soft">{t.placesMark}</span>
              </p>
              <h2 id="places-title" className="section-title max-w-3xl">
                {t.placesTitle}
              </h2>
              <p className="mt-5 max-w-2xl text-cream/70">{t.placesLead}</p>
            </Reveal>
          </div>
        </section>

        <section className="section bg-cream" aria-labelledby="places-title">
          <div className="section-wrap">
            <PlaceReel
              liveLabel={t.placeLive}
              planLabel={t.placePlan}
              readNote={t.readNote}
              nextLabel={t.placeNext}
              prevLabel={t.placePrev}
              slides={placeSlides.map((place) => {
                const p = placeCopy(place, locale);
                return {
                  slug: place.slug,
                  title: p.title,
                  cue: p.cue,
                  alt: p.alt,
                  image: place.image,
                  state: p.state,
                };
              })}
            />
          </div>
        </section>

        <div className="section-rule" aria-hidden />
        <MasterPlan copy={v2} />
        <CivicFilm copy={v2} playLabel={t.play} pauseLabel={t.pause} />

        <section id="sir" className="section section-warm">
          <div className="section-wrap">
            <Reveal variant="rise">
              <p className="chapter-mark">{t.groundMark}</p>
              <h2 className="section-title max-w-2xl text-forest">
                {t.groundTitle}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-forest/70">
                {t.groundLead}
              </p>
            </Reveal>

            <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <ul className="space-y-0">
                {t.whyDholera.map((item, i) => (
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
                {t.locationPoints.map((item, i) => (
                  <Reveal key={item.title} variant="soft-scale" delayMs={i * 70}>
                    <div id={item.id} className="h-full bg-cream px-5 py-6">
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
          className="section relative overflow-hidden bg-ink text-cream"
        >
          <div aria-hidden className="absolute inset-0">
            <Image
              src="/place-cargo.jpg"
              alt={t.cargoAlt}
              fill
              sizes="100vw"
              className="media-ground hero-kenburns object-cover object-center opacity-35"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,35,25,0.92)_0%,rgba(107,74,47,0.35)_55%,rgba(11,35,25,0.7)_100%)]"
          />
          <div className="section-wrap relative z-10">
            <Reveal variant="soft-blur">
              <p className="chapter-mark !text-cognac-soft">{t.cargoMark}</p>
              <h2 className="section-title section-title-lg max-w-4xl">
                {t.cargoTitle}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
                {t.cargoLead}
              </p>
            </Reveal>
            <StaggerReveal
              className="mt-12 grid gap-6 border-t border-cognac/30 pt-10 md:grid-cols-3"
              from="start"
              variant="fade"
            >
              {t.cargoPoints.map((line) => (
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

        <section id="logistics" className="section bg-cream">
          <div className="section-wrap-narrow">
            <Reveal variant="rise">
              <p className="chapter-mark">{t.logisticsMark}</p>
              <h2 className="section-title text-forest">
                {t.logisticsTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-forest/70">
                {t.logisticsP1}
              </p>
              <p className="mt-4 text-base leading-relaxed text-forest/70">
                {t.logisticsP2}
              </p>
            </Reveal>
          </div>
        </section>

        <div className="section-rule" aria-hidden />
        <section
          id="services"
          className="section bg-forest text-cream"
        >
          <div className="section-wrap">
            <Reveal variant="rise">
              <p className="chapter-mark !text-cream/80">{t.ethiqueMark}</p>
              <h2 className="section-title max-w-2xl">
                {t.ethiqueTitle}
              </h2>
            </Reveal>
            <StaggerReveal
              className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2"
              variant="rise"
            >
              {t.whyEthique.map((item) => (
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

        <section id="projects" className="section bg-beige">
          <div className="section-wrap">
            <Reveal variant="soft-blur">
              <p className="chapter-mark">{t.acquireMark}</p>
              <h2 className="section-title text-forest">
                {t.acquireTitle}
              </h2>
            </Reveal>
            <StaggerReveal className="mt-12 space-y-4" variant="soft-scale">
              {t.offerings.map((item) => (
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
        <section id="path" className="section bg-cream">
          <div className="section-wrap-narrow">
            <Reveal variant="rise">
              <p className="chapter-mark">{t.pathMark}</p>
              <h2 className="section-title text-forest">
                {t.pathTitle}
              </h2>
              <p className="mt-4 max-w-xl text-forest/70">{t.pathLead}</p>
            </Reveal>
            <StaggerReveal
              as="ol"
              className="process-rail mt-14 space-y-0"
              variant="rise"
            >
              {t.steps.map((step) => (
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

        <FaqSection locale={locale} />

        <VisionBanner copy={v2} enquire={t.enquire} />

        <section id="webinar" className="section bg-beige text-forest">
          <div className="section-wrap grid gap-12 md:grid-cols-2 md:items-start md:gap-16">
            <Reveal variant="rise">
              <p className="chapter-mark">Live session</p>
              <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
                Join the {SESSION.title}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-forest/75">
                Register with your WhatsApp number. We will send the Zoom link
                and a reminder 12 hours before {SESSION.displayDateTime}.
              </p>
            </Reveal>
            <Reveal delayMs={120} variant="soft-scale">
              <div className="border border-cognac/35 bg-forest p-6 text-cream md:p-8">
                <WebinarRegisterForm />
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="enquire"
          className="section bg-forest text-cream"
        >
          <div className="section-wrap grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal variant="rise">
              <p className="chapter-mark !text-cognac-soft">{t.enquireMark}</p>
              <h2 className="section-title">
                {t.enquireTitle}
              </h2>
              <p className="mt-5 max-w-md text-cream/70">{t.enquireLead}</p>
              <div className="mt-10 space-y-3 font-mono text-sm tracking-wide text-cream/85">
                <p>
                  <a className="inline-flex min-h-11 items-center hover:text-cognac-soft" href="tel:+918595111222">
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
                <EnquireForm locale={locale} />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <ContactDock enquire={t.enquire} whatsapp={t.whatsapp} />
    </>
  );
}
