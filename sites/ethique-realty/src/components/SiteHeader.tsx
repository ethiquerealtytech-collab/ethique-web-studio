"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { getHomeCopy } from "@/data/homeCopy";
import type { Locale } from "@/lib/locale";

type Props = {
  locale?: Locale;
};

type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

function NavItems({
  items,
  solid,
  onNavigate,
  stacked = false,
}: {
  items: NavItem[];
  solid: boolean;
  onNavigate?: () => void;
  stacked?: boolean;
}) {
  return items.map((link) =>
    link.children ? (
      <div key={link.href} className={stacked ? "" : "group relative"}>
        <a
          href={link.href}
          onClick={onNavigate}
          className={solid ? "hover:text-cognac" : "hover:text-cognac-soft"}
        >
          {link.label}
        </a>
        <div
          className={
            stacked
              ? "mt-2 flex flex-col gap-2 pl-3"
              : `invisible absolute left-0 top-full z-50 min-w-44 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100`
          }
        >
          <div
            className={
              stacked
                ? "flex flex-col gap-2"
                : `flex flex-col gap-2 border px-4 py-3 ${
                    solid
                      ? "border-forest/10 bg-cream text-forest/80"
                      : "border-cream/15 bg-forest text-cream/85"
                  }`
            }
          >
            {link.children.map((child) => (
              <a
                key={child.href}
                href={child.href}
                onClick={onNavigate}
                className={
                  solid ? "hover:text-cognac" : "hover:text-cognac-soft"
                }
              >
                {child.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    ) : (
      <a
        key={link.href}
        href={link.href}
        onClick={onNavigate}
        className={solid ? "hover:text-cognac" : "hover:text-cognac-soft"}
      >
        {link.label}
      </a>
    ),
  );
}

export function SiteHeader({ locale = "en" }: Props) {
  const headerRef = useRef<HTMLElement>(null);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const t = getHomeCopy(locale);
  const tone = solid ? "solid" : "hero";

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    lastY.current = window.scrollY;
    let frame = 0;

    const paint = () => {
      const y = window.scrollY;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mix = reduce ? (y > 80 ? 1 : 0) : Math.min(1, Math.max(0, (y - 12) / 200));
      el.style.setProperty("--header-mix", mix.toFixed(3));
      setSolid(mix > 0.45);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      // Stay on screen through the logo crossfade, both directions.
      if (y < 240) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
        setOpen(false);
      } else if (delta < -8) {
        setHidden(false);
      }

      lastY.current = y;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`site-header fixed inset-x-0 top-0 z-40 ${
        solid ? "site-header--solid" : "site-header--over-hero"
      }${hidden ? " site-header--hidden" : ""}`}
    >
      <div className="site-gutter mx-auto flex h-16 max-w-6xl items-center justify-between md:h-20">
        <a
          href="#main"
          aria-label={t.logoAlt}
          className="relative block h-9 w-36 shrink-0 md:h-10 md:w-44"
        >
          <Image
            src="/logo-dark.png"
            alt=""
            fill
            sizes="176px"
            className="header-logo-on-dark object-contain object-left"
            priority
          />
          <Image
            src="/logo-light-header.png"
            alt=""
            fill
            sizes="176px"
            className="header-logo-on-light object-contain object-left"
          />
        </a>
        <nav
          className={`hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 xl:flex ${
            solid ? "text-forest/75" : "text-cream/80"
          }`}
        >
          <NavItems items={t.nav} solid={solid} />
          <LocaleSwitcher locale={locale} tone={tone} compact />
        </nav>
        <div className="flex items-center gap-3 xl:hidden">
          <LocaleSwitcher locale={locale} tone={tone} compact />
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
              solid ? "text-forest" : "text-cognac-soft"
            }`}
          >
            {t.menu}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          className={`site-gutter flex flex-col gap-4 border-t px-5 py-5 font-mono text-[11px] uppercase tracking-[0.16em] xl:hidden ${
            solid
              ? "border-forest/10 bg-cream text-forest/80"
              : "border-cream/15 bg-forest text-cream/85"
          }`}
        >
          <NavItems
            items={t.nav}
            solid={solid}
            stacked
            onNavigate={() => setOpen(false)}
          />
        </nav>
      ) : null}
    </header>
  );
}
