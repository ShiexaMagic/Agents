import { links, ui, type Locale } from '@/lib/content';
import { Logo } from './Logo';

export function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer">
      <div>
        <Logo size={32} />
        <p>{ui[lang].footer}</p>
      </div>
      <nav>
        <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
        <a href={links.facebook} target="_blank" rel="noreferrer">Facebook</a>
        <a href={links.youtube} target="_blank" rel="noreferrer">YouTube</a>
      </nav>
      <p className="copy">© {new Date().getFullYear()} MGI Production</p>
    </footer>
  );
}
