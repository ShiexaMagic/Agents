import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Aperture } from '@/components/Aperture';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Timecode } from '@/components/Timecode';
import { Corners, Rec } from '@/components/Viewfinder';
import { isLocale, links, ui } from '@/lib/content';

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: ui[lang].contactTitle, description: ui[lang].contactLead } : {};
}

export default async function Contact({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  const rows = [
    { label: 'Instagram', handle: '@mgi.production', href: links.instagram },
    { label: 'Facebook', handle: 'MGIadvertising', href: links.facebook },
    { label: 'YouTube', handle: '@MGIadvertising', href: links.youtube },
  ];
  return (
    <>
      <Header lang={lang} path="/contact" />
      <main id="main">
        <section className="contact-hero wrap">
          <div className="contact-frame">
            <Corners />
            <div className="hud hud-top" aria-hidden="true">
              <Rec />
              <Timecode className="tc" />
            </div>
            <Aperture className="contact-iris" stroke="var(--red)" width={1.2} />
            <p className="kicker"><span className="kicker-dot" />{t.contactKicker}</p>
            <h1 className="contact-title display">{t.contactHeadline}</h1>
            <p className="lead">{t.contactLead}</p>
            <a className="btn btn-red btn-lg" href={links.dm} target="_blank" rel="noreferrer">
              {t.writeDm} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="wrap section-tight contact-grid" aria-labelledby="elsewhere">
          <div>
            <h2 id="elsewhere" className="kicker">{t.elsewhere}</h2>
            <ul className="contact-list">
              {rows.map((r) => (
                <li key={r.label}>
                  <a href={r.href} target="_blank" rel="noreferrer">
                    <span className="cl-label">{r.label}</span>
                    <span className="cl-handle display">{r.handle}</span>
                    <span className="cl-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="based">
            <h2 className="kicker">{t.basedIn}</h2>
            <p className="based-city display">{t.location}</p>
            <p className="meta">41.7151°N · 44.8271°E</p>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
