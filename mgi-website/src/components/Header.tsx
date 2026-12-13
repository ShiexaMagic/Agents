'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { links, ui, type Locale } from '@/lib/content';
import { Logo } from './Logo';
import { Timecode } from './Timecode';
import { Rec } from './Viewfinder';

export function Header({ lang, path = '' }: { lang: Locale; path?: string }) {
  const t = ui[lang];
  const other: Locale = lang === 'ka' ? 'en' : 'ka';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const items = [
    ['/work', t.nav.work],
    ['/live', t.nav.live],
    ['/about', t.nav.about],
    ['/contact', t.nav.contact],
  ] as const;
  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('menu-open');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header id="top" className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="header-bar">
        <Link href={`/${lang}`} className="header-logo" aria-label="MGI Production" onClick={() => setOpen(false)}>
          <Logo size={38} />
        </Link>
        <div className="header-status" aria-hidden="true">
          <Rec />
          <Timecode className="tc" />
        </div>
        <nav className="header-nav" aria-label={t.menu}>
          {items.map(([href, label]) => (
            <Link key={href} href={`/${lang}${href}`} aria-current={isCurrent(href) ? 'page' : undefined}>
              {label}
            </Link>
          ))}
          <Link href={`/${other}${path}`} className="lang-switch" hrefLang={other} lang={other} aria-label={t.langName}>
            {other === 'en' ? 'EN' : 'ქა'}
          </Link>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle-label">{open ? t.close : t.menu}</span>
          <span className="menu-toggle-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label={t.menu}>
          <ol>
            {([['', t.nav.home], ...items] as const).map(([href, label], i) => (
              <li key={href}>
                <Link
                  href={`/${lang}${href}`}
                  aria-current={(href === '' ? path === '' : isCurrent(href)) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="mm-num">{String(i + 1).padStart(2, '0')}</span>
                  {label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu-foot">
          <Link href={`/${other}${path}`} hrefLang={other} lang={other} className="mm-lang">
            {t.langName}
          </Link>
          <a href={links.dm} target="_blank" rel="noreferrer" className="btn btn-red">
            {t.writeDm} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
