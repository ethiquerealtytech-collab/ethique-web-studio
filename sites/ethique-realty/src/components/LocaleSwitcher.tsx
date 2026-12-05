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

/** EN + HI are primary. GU + MR stay available but quieter. */
export function LocaleSwitcher({
  locale,
  tone = "hero",
  compact = false,
}: Props) {
  const gap = compact ? "gap-2" : "gap-2.5";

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
            {item.shortLabel}
          </Link>
        </span>
      ))}
      {/* Keep all locales discoverable for crawlers even if UI collapses later */}
      <span className="sr-only">
        {locales.map((l) => l.nativeLabel).join(", ")}
      </span>
    </div>
  );
}
