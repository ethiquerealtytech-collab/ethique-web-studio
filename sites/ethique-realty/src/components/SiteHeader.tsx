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

function MobileNav({
  items,
  onNavigate,
}: {
  items: NavItem[];
  onNavigate: () => void;
}) {
  return (
    <div className="flex flex-col">
      {items.map((link) => (
        <div key={link.href} className="border-b border-forest/10">
          <a
            href={link.href}
            onClick={onNavigate}
            className="flex min-h-12 items-center text-forest hover:text-cognac"
          >
            {link.label}
          </a>
          {link.children ? (
            <div className="mb-2 ml-1 flex flex-col border-l border-cognac/50 pl-4">
              {link.children.map((child) => (
                <a
                  key={child.href}
                  href={child.href}
                  onClick={onNavigate}
                  className="flex min-h-11 items-center text-forest/55 hover:text-cognac"
                >
                  {child.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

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

    let lastY = window.scrollY;
    let away = false;
    let pending = 0;

    const paint = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      if (open || y < 40) {
        away = false;
        pending = 0;
      } else if (delta !== 0) {
        if ((delta > 0) !== (pending > 0)) pending = 0;
        pending += delta;
        if (pending > 8) {
          away = true;
          pending = 0;
        } else if (pending < -8) {
          away = false;
          pending = 0;
        }
      }

      el.classList.toggle("site-header--away", away);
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

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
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
        <nav className="site-gutter fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-forest/10 bg-cream pb-10 pt-1 font-mono text-[12px] uppercase tracking-[0.16em] md:top-20 xl:hidden">
          <MobileNav items={t.nav} onNavigate={() => setOpen(false)} />
        </nav>
      ) : null}
    </header>
  );
}
