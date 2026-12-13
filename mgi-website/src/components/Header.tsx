import Link from 'next/link';
import { ui, type Locale } from '@/lib/content';
import { Logo } from './Logo';

export function Header({ lang, path = '' }: { lang: Locale; path?: string }) {
  const t = ui[lang].nav;
  const other: Locale = lang === 'ka' ? 'en' : 'ka';
  const items = [
    ['', t.home],
    ['/work', t.work],
    ['/about', t.about],
    ['/contact', t.contact],
  ] as const;
  return (
    <header className="site-header">
      <Link href={`/${lang}`} aria-label="MGI Production">
        <Logo />
      </Link>
      <nav>
        {items.map(([href, label]) => (
          <Link key={href} href={`/${lang}${href}`}>
            {label}
          </Link>
        ))}
        <Link href={`/${other}${path}`} className="lang" hrefLang={other}>
          {other === 'en' ? 'EN' : 'ქა'}
        </Link>
      </nav>
    </header>
  );
}
