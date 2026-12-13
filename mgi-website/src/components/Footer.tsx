import Link from 'next/link';
import { contacts, links, telHref, ui, type Locale } from '@/lib/content';
import { Aperture } from './Aperture';

export function Footer({ lang }: { lang: Locale }) {
  const t = ui[lang];
  return (
    <footer className="site-footer">
      <div className="footer-top wrap">
        <div className="footer-cta">
          <p className="meta">{t.follow}</p>
          <a className="footer-dm" href={links.instagram} target="_blank" rel="noreferrer">
            @mgi.production <span aria-hidden="true">↗</span>
          </a>
        </div>
        <nav className="footer-cols" aria-label="Footer">
          <ul>
            <li><Link href={`/${lang}`}>{t.nav.home}</Link></li>
            <li><Link href={`/${lang}/work`}>{t.nav.work}</Link></li>
            <li><Link href={`/${lang}/live`}>{t.nav.live}</Link></li>
            <li><Link href={`/${lang}/about`}>{t.nav.about}</Link></li>
            <li><Link href={`/${lang}/contact`}>{t.nav.contact}</Link></li>
          </ul>
          <ul>
            <li><a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href={links.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
            <li><a href={links.youtube} target="_blank" rel="noreferrer">YouTube</a></li>
          </ul>
          <ul className="footer-people">
            {contacts.map((c) => (
              <li key={c.email}>
                <span>{c.name[lang]}</span>
                <a href={telHref(c.phone)}>{c.phone}</a>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="footer-mark" aria-hidden="true">
        <span>MGI</span>
        <Aperture className="footer-aperture" fill="var(--red)" />
        <span>PRODUCTION</span>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} MGI Production</span>
        <span>{t.footer}</span>
        <a href="#top">{t.toTop} ↑</a>
      </div>
    </footer>
  );
}
