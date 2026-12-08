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
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const t = getHomeCopy(locale);
  const tone = solid ? "solid" : "hero";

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
        setOpen(false);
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
        <a href="#main" className="relative h-10 w-36 md:h-12 md:w-44">
          <Image
            src={solid ? "/logo-light-clean.png" : "/logo-dark.png"}
            alt={t.logoAlt}
            fill
            sizes="176px"
            className="object-contain object-left"
            priority
          />
        </a>
        <nav
          className={`hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] xl:flex ${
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
            className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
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
