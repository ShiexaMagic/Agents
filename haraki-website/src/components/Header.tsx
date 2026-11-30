"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { locales, localeNames, switchLocalePath, type Locale } from "@/i18n/config";
import { Logo } from "./Logo";
import { CloseIcon } from "./Icons";

export type NavItem = { href: string; label: string };

type Props = {
  locale: Locale;
  brand: string;
  brandSub: string;
  items: NavItem[];
  labels: { openMenu: string; closeMenu: string; menu: string; mainNavigation: string; language: string };
  /** aria-label for each target language link, in that language. */
  switchLabels: Record<Locale, string>;
  /** Extra controls next to the menu button (e.g. the cart link). */
  actions?: ReactNode;
};

export function Header({ locale, brand, brandSub, items, labels, switchLabels, actions }: Props) {
  const pathname = usePathname() || `/${locale}`;
  // The menu is "open for a given path": navigating anywhere closes it automatically.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Start the panel right below the header (the demo notice bar may sit above it).
    const bottom = headerRef.current?.getBoundingClientRect().bottom;
    if (panelRef.current && bottom) panelRef.current.style.top = `${Math.max(0, bottom)}px`;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === `/${locale}` ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));

  const switcher = (
    <ul className="flex items-center" aria-label={labels.language}>
      {locales.map((l) => (
        <li key={l}>
          {l === locale ? (
            <span
              aria-current="true"
              lang={l}
              className="font-accent inline-flex min-h-11 min-w-10 items-center justify-center border border-fg px-1.5 text-xs"
            >
              {localeNames[l].short}
            </span>
          ) : (
            <Link
              href={switchLocalePath(pathname, l)}
              hrefLang={l}
              lang={l}
              aria-label={switchLabels[l]}
              className="font-accent inline-flex min-h-11 min-w-10 items-center justify-center border border-transparent px-1.5 text-xs text-muted transition-colors hover:border-line hover:text-fg"
              scroll={false}
            >
              {localeNames[l].short}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
          <Link href={`/${locale}`} className="group flex min-w-0 items-center gap-2 sm:gap-3" aria-label={`${brand} — ${brandSub}`}>
            <Logo className="h-10 transition-transform duration-500 group-hover:-rotate-6 sm:h-14" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-[0.14em] sm:text-xl sm:tracking-[0.18em]">
                {brand.toUpperCase()}
              </span>
              <span className="font-accent mt-1 hidden text-[0.7rem] whitespace-nowrap text-muted sm:block xl:hidden 2xl:block">{brandSub}</span>
            </span>
          </Link>

          <nav aria-label={labels.mainNavigation} className="hidden xl:block">
            <ul className="flex items-center">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="font-accent relative inline-flex min-h-11 items-center px-2 text-sm whitespace-nowrap text-muted 2xl:px-3 transition-colors hover:text-fg aria-[current=page]:text-fg after:absolute after:inset-x-2 2xl:after:inset-x-3 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-fg after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {switcher}
            {actions}
            <button
              ref={buttonRef}
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border border-line px-2.5 text-sm font-accent sm:px-3 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? labels.closeMenu : labels.openMenu}
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              {open ? (
                <CloseIcon />
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M4 17h10" />
                </svg>
              )}
              <span className="hidden sm:inline">{labels.menu}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu panel — rendered outside <header>: its backdrop-filter would otherwise
          become the containing block of this position:fixed element. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-bg sm:top-20 xl:hidden"
      >
        <nav aria-label={labels.mainNavigation} className="mx-auto flex max-w-6xl flex-col px-4 py-8 sm:px-6">
          <ul className="flex flex-col">
            {items.map((item, i) => (
              <li key={item.href} className="animate-fade-up border-b border-line" style={{ animationDelay: `${i * 40}ms` }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="font-accent flex min-h-14 items-center text-2xl text-muted aria-[current=page]:text-fg"
                  onClick={() => setOpenPath(null)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
