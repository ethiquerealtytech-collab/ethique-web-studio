"use client";

import { useEffect } from "react";
import type { Locale } from "@/data/copy";

/** Keeps <html lang> in step with the route, since the root layout is shared. */
export function SetLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
