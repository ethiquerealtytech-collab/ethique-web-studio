import { getHomeCopy } from "@/data/homeCopy";
import type { Locale } from "@/lib/locale";

type Props = {
  locale?: Locale;
};

/** Promise strip. Static on purpose: it sits on the first scroll and should not pop in. */
export function TrustStrip({ locale = "en" }: Props) {
  const t = getHomeCopy(locale);

  return (
    <section
      className="border-y border-cognac/15 bg-beige"
      aria-label={t.trustLabel}
    >
      <div className="section-wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-5 py-6 md:py-7">
        <p className="font-display text-sm italic tracking-wide text-cognac md:text-base">
          {t.trustLabel}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:gap-x-10">
          {t.trust.map((item, i) => (
            <div key={item.label} className="flex items-center gap-6 md:gap-10">
              {i > 0 && (
                <span
                  aria-hidden
                  className="hidden h-1.5 w-1.5 rotate-45 bg-cognac/70 sm:block"
                />
              )}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest/45">
                  {item.label}
                </p>
                <p className="mt-0.5 font-display text-lg text-forest md:text-xl">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
