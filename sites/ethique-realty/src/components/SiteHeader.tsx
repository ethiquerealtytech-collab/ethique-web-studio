"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  const [open, setOpen] = useState(false);
  const t = getHomeCopy(locale);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    let frame = 0;

    const paint = () => {
      const y = window.scrollY;
      const limit = el.offsetHeight || 64;
      // Stays on screen at rest. Scroll carries it up with the page.
      const shift = open ? 0 : Math.min(Math.max(y, 0), limit);
      el.style.transform = `translate3d(0, ${-shift}px, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header fixed inset-x-0 top-0 z-40">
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
        <nav className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-forest/75 xl:flex">
          <NavItems items={t.nav} solid />
        </nav>
        <div className="flex items-center xl:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-label={t.menu}
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center text-forest"
          >
            <span className="relative block h-3.5 w-5" aria-hidden>
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="site-gutter flex flex-col gap-4 border-t border-forest/10 bg-cream px-5 py-5 font-mono text-[11px] uppercase tracking-[0.16em] text-forest/80 xl:hidden">
          <NavItems items={t.nav} solid stacked onNavigate={() => setOpen(false)} />
        </nav>
      ) : null}
    </header>
  );
}
