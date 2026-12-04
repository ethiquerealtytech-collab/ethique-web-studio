"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Props = {
  locale?: "en" | "hi";
};

const copy = {
  en: {
    links: [
      { href: "#about", label: "About" },
      { href: "#corridor", label: "Corridor" },
      { href: "#places", label: "Places" },
      { href: "#cargo", label: "Cargo" },
      { href: "#path", label: "Path" },
    ],
    enquire: "Enquire",
    langHref: "/hi",
    langLabel: "हिं",
    call: "Call",
  },
  hi: {
    links: [
      { href: "#about", label: "परिचय" },
      { href: "#corridor", label: "कॉरिडोर" },
      { href: "#places", label: "जगहें" },
      { href: "#cargo", label: "कार्गो" },
      { href: "#path", label: "रास्ता" },
    ],
    enquire: "पूछें",
    langHref: "/",
    langLabel: "EN",
    call: "कॉल",
  },
};

export function SiteHeader({ locale = "en" }: Props) {
  const [solid, setSolid] = useState(false);
  const t = copy[locale];

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter,color] duration-300 ${
        solid ? "site-header--solid" : "site-header--over-hero"
      }`}
    >
      <div className="site-gutter mx-auto flex h-16 max-w-6xl items-center justify-between md:h-20">
        <a href="#top" className="relative h-10 w-36 md:h-12 md:w-44">
          <Image
            src={solid ? "/logo-light-clean.png" : "/logo-dark.png"}
            alt="Ethique Realty"
            fill
            className="object-contain object-left"
            priority
          />
        </a>
        <nav
          className={`hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.18em] lg:flex ${
            solid ? "text-forest/75" : "text-cream/80"
          }`}
        >
          {t.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={solid ? "hover:text-mehroon" : "hover:text-mehroon-soft"}
            >
              {link.label}
            </a>
          ))}
          <a
            href={t.langHref}
            className={
              solid
                ? "text-mehroon hover:text-mehroon-soft"
                : "text-gold-soft hover:text-gold"
            }
          >
            {t.langLabel}
          </a>
          <a href="#enquire" className="btn-cta">
            {t.enquire}
          </a>
        </nav>
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={t.langHref}
            className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
              solid ? "text-mehroon" : "text-gold-soft"
            }`}
          >
            {t.langLabel}
          </a>
          <a
            href="tel:+918595111222"
            className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
              solid ? "text-forest" : "text-mehroon-soft"
            }`}
          >
            {t.call}
          </a>
        </div>
      </div>
    </header>
  );
}
