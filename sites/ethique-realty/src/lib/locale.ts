export type Locale = "en" | "hi" | "gu" | "mr";

export type LocaleMeta = {
  code: Locale;
  /** BCP 47 for html lang + hreflang */
  bcp47: string;
  /** Bare language code (catch-all hreflang) */
  language: string;
  path: string;
  /** Short label in native script */
  shortLabel: string;
  /** Full native name */
  nativeLabel: string;
  /** English name for accessibility */
  englishLabel: string;
  /** EN + HI stay primary in the language UI */
  primary: boolean;
};

export const locales: LocaleMeta[] = [
  {
    code: "en",
    bcp47: "en-IN",
    language: "en",
    path: "/",
    shortLabel: "EN",
    nativeLabel: "English",
    englishLabel: "English",
    primary: true,
  },
  {
    code: "hi",
    bcp47: "hi-IN",
    language: "hi",
    path: "/hi",
    shortLabel: "हिं",
    nativeLabel: "हिन्दी",
    englishLabel: "Hindi",
    primary: true,
  },
  {
    code: "gu",
    bcp47: "gu-IN",
    language: "gu",
    path: "/gu",
    shortLabel: "ગુ",
    nativeLabel: "ગુજરાતી",
    englishLabel: "Gujarati",
    primary: false,
  },
  {
    code: "mr",
    bcp47: "mr-IN",
    language: "mr",
    path: "/mr",
    shortLabel: "मरा",
    nativeLabel: "मराठी",
    englishLabel: "Marathi",
    primary: false,
  },
];

export const primaryLocales = locales.filter((l) => l.primary);
export const secondaryLocales = locales.filter((l) => !l.primary);

export function getLocaleMeta(code: Locale): LocaleMeta {
  return locales.find((l) => l.code === code) ?? locales[0];
}

export function localePath(code: Locale): string {
  return getLocaleMeta(code).path;
}

/** Absolute URL path for a locale home. */
export function localeHref(code: Locale): string {
  const path = localePath(code);
  return path === "/" ? "/" : path;
}

/**
 * Relative hreflang map for Next `metadata.alternates.languages`.
 * metadataBase turns these into absolute URLs in the HTML head.
 * Includes region tags, bare language catch-alls, and x-default.
 */
export const hreflangAlternates: Record<string, string> = Object.fromEntries([
  ...locales.flatMap((l) => [
    [l.bcp47, l.path],
    [l.language, l.path],
  ]),
  ["x-default", "/"],
]);

/** Absolute hreflang map for sitemap XML (relative values are ignored there). */
export function absoluteHreflangAlternates(origin: string): Record<string, string> {
  const base = origin.replace(/\/$/, "");
  return Object.fromEntries(
    Object.entries(hreflangAlternates).map(([code, path]) => [
      code,
      path === "/" ? base : `${base}${path}`,
    ]),
  );
}
