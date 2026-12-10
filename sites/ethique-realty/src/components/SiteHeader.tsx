"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MobileActionBar } from "@/components/MobileActionBar";
import { getHomeCopy } from "@/data/homeCopy";
import type { Locale } from "@/lib/locale";
import { siteConfig } from "@/lib/site";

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
  const tone = solid ? "text-forest/80 hover:text-cognac" : "text-cream/85 hover:text-cognac-soft";

  return items.map((link) =>
    link.children ? (
      <div key={link.href} className={stacked ? "" : "group relative"}>
        <a
          href={link.href}
          onClick={onNavigate}
          className={`nav-link ${stacked ? "nav-link-plain" : ""} ${tone}`}
        >
          {link.label}
        </a>
        <div
          className={
            stacked
              ? "mt-1 flex flex-col"
              : "invisible absolute left-0 top-full z-50 min-w-52 pt-2 opacity-0 translate-y-1 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
          }
        >
          <div
            className={
              stacked
                ? "flex flex-col border-l border-current/20 pl-3"
                : `flex flex-col border px-3 py-2 shadow-[0_12px_40px_rgba(11,35,25,0.16)] ${
                    solid
                      ? "border-forest/10 bg-cream text-forest/80"
                      : "border-cream/15 bg-forest text-cream/85"
                  }`
            }
          >
            {link.children.map((child) => (
              <a
                key={child.href + child.label}
                href={child.href}
                onClick={onNavigate}
                className={`nav-link nav-link-plain ${
                  solid ? "hover:text-cognac" : "hover:text-cognac-soft"
                }`}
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
        className={`nav-link ${stacked ? "nav-link-plain" : ""} ${tone}`}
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

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (open || y < 240) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
        setOpen(false);
      } else if (delta < -8) {
        setHidden(false);
      }

      lastY.current = y;
      setSolid(y > 64);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const callClass = `nav-link nav-link-plain font-mono text-[11px] uppercase tracking-[0.14em] ${
    solid ? "text-forest" : "text-cognac-soft"
  }`;

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-40 ${
          solid ? "site-header--solid" : "site-header--over-hero"
        }${hidden ? " site-header--hidden" : ""}`}
      >
        <div className="section-wrap flex h-16 items-center justify-between md:h-20">
          <a
            href="#main"
            aria-label={t.logoAlt}
            className="relative block h-9 w-36 shrink-0 overflow-hidden md:h-10 md:w-44"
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
            className={`hidden items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] xl:flex ${
              solid ? "text-forest/75" : "text-cream/80"
            }`}
            aria-label={t.footerPagesLabel}
          >
            <NavItems items={t.nav} solid={solid} />
          </nav>
          <div className="flex items-center gap-1 xl:hidden">
            <a href={`tel:${siteConfig.phoneE164}`} className={callClass}>
              {t.call}
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
              className={`nav-link nav-link-plain font-mono text-[11px] uppercase tracking-[0.14em] ${
                solid ? "text-forest" : "text-cognac-soft"
              }`}
            >
              {open ? t.menuClose : t.menu}
            </button>
          </div>
        </div>
        {open ? (
          <nav
            id="site-menu"
            className={`site-menu border-t font-mono text-[11px] uppercase tracking-[0.14em] xl:hidden ${
              solid
                ? "border-forest/10 bg-cream text-forest/80"
                : "border-cream/15 bg-forest text-cream/85"
            }`}
          >
            <div className="section-wrap flex flex-col py-4">
              <NavItems
                items={t.nav}
                solid={solid}
                stacked
                onNavigate={() => setOpen(false)}
              />
            </div>
          </nav>
        ) : null}
      </header>
      <MobileActionBar call={t.call} whatsapp={t.whatsapp} />
    </>
  );
}
