"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  locale?: "en" | "hi";
};

const copy = {
  en: {
    links: [
      { href: "#about", label: "About" },
      { href: "#corridor", label: "Corridor" },
      { href: "#places", label: "Places" },
      { href: "#faq", label: "FAQ" },
      { href: "#path", label: "Path" },
    ],
    enquire: "Enquire",
    langHref: "/hi",
    langLabel: "हिं",
    homeHref: "#main",
    call: "Call",
  },
  hi: {
    links: [
      { href: "#about", label: "परिचय" },
      { href: "#corridor", label: "कॉरिडोर" },
      { href: "#places", label: "जगहें" },
      { href: "#faq", label: "सवाल" },
      { href: "#path", label: "रास्ता" },
    ],
    enquire: "पूछें",
    langHref: "/",
    langLabel: "EN",
    homeHref: "#main",
    call: "कॉल",
  },
};

export function SiteHeader({ locale = "en" }: Props) {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const t = copy[locale];

  useEffect(() => {
    lastY.current = window.scrollY;
    setSolid(window.scrollY > 40);

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      setSolid(y > 40);

      if (y < 48) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter,color,transform,opacity] duration-300 ${
        solid ? "site-header--solid" : "site-header--over-hero"
      }${hidden ? " site-header--hidden" : ""}`}
    >
      <div className="site-gutter mx-auto flex h-16 max-w-6xl items-center justify-between md:h-20">
        <a href={t.homeHref} className="relative h-10 w-36 md:h-12 md:w-44">
          <Image
            src={solid ? "/logo-light-clean.png" : "/logo-dark.png"}
            alt="Ethique Realty - Dholera land advisory"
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
              className={solid ? "hover:text-cognac" : "hover:text-cognac-soft"}
            >
              {link.label}
            </a>
          ))}
          <a
            href={t.langHref}
            className={
              solid
                ? "text-cognac hover:text-cognac-soft"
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
              solid ? "text-cognac" : "text-gold-soft"
            }`}
          >
            {t.langLabel}
          </a>
          <a
            href="tel:+918595111222"
            className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
              solid ? "text-forest" : "text-cognac-soft"
            }`}
          >
            {t.call}
          </a>
        </div>
      </div>
    </header>
  );
}
