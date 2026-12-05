export type Locale = "en" | "hi" | "gu" | "mr";

export type LocaleMeta = {
  code: Locale;
  /** BCP 47 for html lang + hreflang */
  bcp47: string;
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
    path: "/",
    shortLabel: "EN",
    nativeLabel: "English",
    englishLabel: "English",
    primary: true,
  },
  {
    code: "hi",
    bcp47: "hi-IN",
    path: "/hi",
    shortLabel: "हिं",
    nativeLabel: "हिन्दी",
    englishLabel: "Hindi",
    primary: true,
  },
  {
    code: "gu",
    bcp47: "gu-IN",
    path: "/gu",
    shortLabel: "ગુ",
    nativeLabel: "ગુજરાતી",
    englishLabel: "Gujarati",
    primary: false,
  },
  {
    code: "mr",
    bcp47: "mr-IN",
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

export const hreflangAlternates: Record<string, string> = {
  "en-IN": "/",
  "hi-IN": "/hi",
  "gu-IN": "/gu",
  "mr-IN": "/mr",
  "x-default": "/",
};
