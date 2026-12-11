"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { MobileActionBar } from "@/components/MobileActionBar";
import { getHomeCopy } from "@/data/homeCopy";
import { localePath, type Locale } from "@/lib/locale";
import { siteConfig } from "@/lib/site";

type Props = {
  locale?: Locale;
};

type NavItem = {
  href: string;
  label: string;
  children?: NavItem[];
};

function resolveHref(locale: Locale, href: string) {
  if (!href.startsWith("#")) return href;
  const base = localePath(locale);
  return base === "/" ? `/${href}` : `${base}${href}`;
}

/** Mobile list uses the short name. Desktop keeps the full label. */
function menuLabel(href: string, label: string) {
  if (href !== "#sir") return label;
  const short = label.split(" - ")[0]?.trim();
  return short || label;
}

function flatChildren(items: NavItem[]): NavItem[] {
  const out: NavItem[] = [];
  for (const item of items) {
    out.push({ href: item.href, label: item.label });
    if (item.children?.length) out.push(...flatChildren(item.children));
  }
  return out;
}

function Flyout({
  items,
  solid,
  locale,
  nested = false,
}: {
  items: NavItem[];
  solid: boolean;
  locale: Locale;
  nested?: boolean;
}) {
  return (
    <div
      className={
        nested
          ? "nav-flyout absolute left-full top-0 z-50 min-w-48 pl-2"
          : "nav-flyout absolute left-0 top-full z-50 min-w-64 pt-2"
      }
    >
      <div
        className={`flex flex-col border px-3 py-2 shadow-[0_12px_40px_rgba(11,35,25,0.16)] ${
          solid
            ? "border-forest/10 bg-cream text-forest/80"
            : "border-cream/15 bg-forest text-cream/85"
        }`}
      >
        {items.map((child) =>
          child.children?.length ? (
            <div key={child.href}>
              <a
                href={resolveHref(locale, child.href)}
                className={`nav-link nav-link-plain ${solid ? "hover:text-cognac" : "hover:text-cognac-soft"}`}
              >
                {child.label}
              </a>
              <div className="mb-1 ml-3 flex flex-col border-l border-current/25 pl-2">
                {child.children.map((nested) => (
                  <a
                    key={nested.href}
                    href={resolveHref(locale, nested.href)}
                    className={`nav-link nav-link-plain ${solid ? "hover:text-cognac" : "hover:text-cognac-soft"}`}
                  >
                    {nested.label}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <a
              key={child.href + child.label}
              href={resolveHref(locale, child.href)}
              className={`nav-link nav-link-plain ${solid ? "hover:text-cognac" : "hover:text-cognac-soft"}`}
            >
              {child.label}
            </a>
          ),
        )}
      </div>
    </div>
  );
}

function NavItems({
  items,
  solid,
  locale,
}: {
  items: NavItem[];
  solid: boolean;
  locale: Locale;
}) {
  const tone = solid ? "text-forest/80 hover:text-cognac" : "text-cream hover:text-cream";

  return items.map((link) =>
    link.children?.length ? (
      <div key={link.href} className="nav-group relative">
        <a href={resolveHref(locale, link.href)} className={`nav-link ${tone}`}>
          {link.label}
        </a>
        <Flyout items={link.children} solid={solid} locale={locale} />
      </div>
    ) : (
      <a key={link.href} href={resolveHref(locale, link.href)} className={`nav-link ${tone}`}>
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
    const root = document.documentElement;
    const gap = Math.max(0, window.innerWidth - root.clientWidth);
    root.style.setProperty("--menu-scroll-gap", `${gap}px`);
    root.classList.add("menu-open");
    document.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("menu-open");
      root.style.removeProperty("--menu-scroll-gap");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeMenuAndGo = (event: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    const href = event.currentTarget.getAttribute("href") ?? "";
    const hashAt = href.indexOf("#");
    if (hashAt < 0) return;
    const id = href.slice(hashAt + 1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    window.history.pushState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
  };

  const actionClass =
    "nav-link nav-link-plain header-action font-mono text-[11px] uppercase tracking-[0.14em]";

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-40 ${
          solid ? "site-header--solid" : "site-header--over-hero"
        }${hidden ? " site-header--hidden" : ""}`}
      >
        <div className="site-header-bar section-wrap flex min-h-16 items-center justify-between gap-3 py-2 md:min-h-20">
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
            className={`hidden max-w-[68%] flex-wrap items-center justify-end gap-0 font-mono text-[10px] uppercase tracking-[0.08em] xl:flex xl:text-[11px] ${
              solid ? "text-forest/75" : "text-cream"
            }`}
            aria-label={t.footerPagesLabel}
          >
            <NavItems items={t.nav} solid={solid} locale={locale} />
          </nav>
          <div className="flex items-center gap-1.5 xl:hidden">
            <a href={`tel:${siteConfig.phoneE164}`} className={actionClass}>
              {t.call}
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
              className={`${actionClass} header-menu-toggle`}
            >
              <span className="header-menu-labels">
                <span className={open ? "header-menu-label is-hidden" : "header-menu-label"}>{t.menu}</span>
                <span className={open ? "header-menu-label" : "header-menu-label is-hidden"}>{t.menuClose}</span>
              </span>
            </button>
          </div>
        </div>
        <div className={`site-menu-layer xl:hidden${open ? " is-open" : ""}`}>
          <button
            type="button"
            className="site-menu-backdrop"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <nav
            id="site-menu"
            className="site-menu"
            aria-label={t.footerPagesLabel}
            aria-hidden={!open}
            inert={!open}
          >
            <div className="section-wrap site-menu-panel">
              <ul className="site-menu-list">
                {t.nav.map((item) => {
                  const children = item.children?.length ? flatChildren(item.children) : [];
                  return (
                    <li key={item.href} className="site-menu-item">
                      <a
                        href={resolveHref(locale, item.href)}
                        onClick={closeMenuAndGo}
                        className="site-menu-link"
                      >
                        {menuLabel(item.href, item.label)}
                      </a>
                      {children.length > 0 ? (
                        <div className="site-menu-children">
                          {children.map((child) => (
                            <a
                              key={child.href + child.label}
                              href={resolveHref(locale, child.href)}
                              onClick={closeMenuAndGo}
                              className="site-menu-child"
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
              <div className="site-menu-lang">
                <LocaleSwitcher locale={locale} tone="solid" />
              </div>
            </div>
          </nav>
        </div>
      </header>
      <MobileActionBar call={t.call} whatsapp={t.whatsapp} />
    </>
  );
}
