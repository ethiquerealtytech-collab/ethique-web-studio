"use client";

import { useEffect } from "react";

/** Nested routes cannot set <html lang>; sync document language on the client. */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previous || "en";
    };
  }, [lang]);

  return null;
}
