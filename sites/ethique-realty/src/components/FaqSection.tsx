import { Reveal } from "@/components/Reveal";
import { getFaq } from "@/data/faq";
import { getHomeCopy } from "@/data/homeCopy";
import type { Locale } from "@/lib/locale";

type Props = {
  locale?: Locale;
};

export function FaqSection({ locale = "en" }: Props) {
  const t = getHomeCopy(locale);
  const items = getFaq(locale);

  return (
    <section id="faq" className="section bg-beige">
      <div className="section-wrap-narrow">
        <Reveal variant="rise">
          <p className="chapter-mark">{t.faqMark}</p>
          <h2 className="section-title text-forest">
            {t.faqTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-forest/70">
            {t.faqLead}
          </p>
        </Reveal>

        <div className="mt-12 space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border border-forest/10 bg-cream px-5 py-4 open:border-cognac/30"
            >
              <summary className="min-h-11 cursor-pointer list-none font-display text-xl text-forest marker:content-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  <span>{item.question}</span>
                  <span
                    aria-hidden
                    className="mt-1 font-mono text-sm text-cognac transition group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-forest/70">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
