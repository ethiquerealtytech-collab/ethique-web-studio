import { faqEn, faqHi } from "@/data/faq";
import { Reveal } from "@/components/Reveal";

type Props = {
  locale?: "en" | "hi";
};

export function FaqSection({ locale = "en" }: Props) {
  const isHi = locale === "hi";
  const items = isHi ? faqHi : faqEn;

  return (
    <section id="faq" className="bg-beige px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal variant="rise">
          <p className="chapter-mark">{isHi ? "सवाल" : "FAQ"}</p>
          <h2 className="mt-5 font-display text-4xl text-forest md:text-5xl">
            {isHi
              ? "खरीद से पहले साफ़ जवाब"
              : "Clear answers before you buy"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-forest/70">
            {isHi
              ? "सीधे सवाल। कोई हाइप नहीं। जो ज़मीन पर लागू होता है, वही।"
              : "Straight questions. No hype. Only what applies on the ground."}
          </p>
        </Reveal>

        <div className="mt-12 space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border border-forest/10 bg-cream px-5 py-4 open:border-cognac/30"
            >
              <summary className="cursor-pointer list-none font-display text-xl text-forest marker:content-none [&::-webkit-details-marker]:hidden">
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
