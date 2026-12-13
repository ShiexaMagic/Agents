import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Aperture } from '@/components/Aperture';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Timecode } from '@/components/Timecode';
import { Corners, Rec } from '@/components/Viewfinder';
import { contacts, isLocale, links, telHref, ui } from '@/lib/content';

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
            <Aperture className="contact-iris" variant="blades" stroke="var(--red)" width={0.5} />
            <p className="kicker"><span className="kicker-dot" />{t.contactKicker}</p>
            <h1 className="contact-title display">{t.contactHeadline}</h1>
            <p className="lead">{t.contactLead}</p>
            <a className="btn btn-red btn-lg" href={links.dm} target="_blank" rel="noreferrer">
              {t.writeDm} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="wrap section-tight" aria-labelledby="people">
          <h2 id="people" className="kicker">{t.callOrWrite}</h2>
          <ul className="people">
            {contacts.map((c) => (
              <li key={c.email}>
                <p className="person-name display">{c.name[lang]}</p>
                <p className="person-role">{c.role[lang]}</p>
                <a className="person-line" href={telHref(c.phone)}>{c.phone}</a>
                <a className="person-line" href={`mailto:${c.email}`}>{c.email}</a>
              </li>
            ))}
          </ul>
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
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
