import Link from "next/link";
import {
  locales,
  primaryLocales,
  secondaryLocales,
  type Locale,
} from "@/lib/locale";

type Props = {
  locale: Locale;
  /** Visual tone over hero vs solid header */
  tone?: "hero" | "solid" | "footer";
  compact?: boolean;
  /**
   * GU + MR only in the footer. Header stays EN + HI.
   * Default false (primary only).
   */
  includeSecondary?: boolean;
};

function linkClass(active: boolean, tone: Props["tone"], primary: boolean) {
  if (tone === "footer") {
    return active
      ? "text-cognac-soft"
      : "text-cream/55 hover:text-cognac-soft";
  }
  if (tone === "solid") {
    if (active) return "text-cognac";
    return primary
      ? "text-forest/70 hover:text-cognac"
      : "text-forest/45 hover:text-cognac";
  }
  if (active) return "text-gold";
  return primary
    ? "text-cream/80 hover:text-cognac-soft"
    : "text-cream/45 hover:text-cognac-soft";
}

/** EN + HI are primary in the header. GU + MR appear only when includeSecondary. */
export function LocaleSwitcher({
  locale,
  tone = "hero",
  compact = false,
  includeSecondary = false,
}: Props) {
  const gap = compact ? "gap-2" : "gap-2.5";
  const showSecondary = includeSecondary && secondaryLocales.length > 0;

  return (
    <div
      className={`flex flex-wrap items-center ${gap} font-mono text-[11px] uppercase tracking-[0.14em]`}
      aria-label="Language"
    >
      {primaryLocales.map((item, i) => (
        <span key={item.code} className="flex items-center gap-2.5">
          {i > 0 && (
            <span aria-hidden className="text-current/30">
              ·
            </span>
          )}
          <Link
            href={item.path}
            hrefLang={item.bcp47}
            aria-current={locale === item.code ? "page" : undefined}
            className={linkClass(locale === item.code, tone, true)}
          >
            {compact ? item.shortLabel : item.nativeLabel}
          </Link>
        </span>
      ))}
      {showSecondary ? (
        <>
          <span aria-hidden className="mx-0.5 text-current/25">
            |
          </span>
          {secondaryLocales.map((item, i) => (
            <span key={item.code} className="flex items-center gap-2.5">
              {i > 0 && (
                <span aria-hidden className="text-current/30">
                  ·
                </span>
              )}
              <Link
                href={item.path}
                hrefLang={item.bcp47}
                aria-current={locale === item.code ? "page" : undefined}
                className={linkClass(locale === item.code, tone, false)}
                title={item.englishLabel}
              >
                {compact ? item.shortLabel : item.nativeLabel}
              </Link>
            </span>
          ))}
        </>
      ) : null}
      {/* Crawlable list of all locales even when header hides secondary */}
      <span className="sr-only">
        {locales.map((l) => l.nativeLabel).join(", ")}
      </span>
    </div>
  );
}
