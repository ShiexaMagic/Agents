import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { isLocale, links, ui } from '@/lib/content';

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: ui[lang].contactTitle } : {};
}

export default async function Contact({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  return (
    <>
      <Header lang={lang} path="/contact" />
      <main>
        <section className="page-head">
          <h1>{t.contactTitle}</h1>
          <p className="lead">{t.contactLead}</p>
          <a className="btn" href={links.dm} target="_blank" rel="noreferrer">{t.writeDm}</a>
        </section>
        <section className="section">
          <ul className="contact-list">
            <li><span>Instagram</span><a href={links.instagram} target="_blank" rel="noreferrer">@mgi.production</a></li>
            <li><span>Facebook</span><a href={links.facebook} target="_blank" rel="noreferrer">MGIadvertising</a></li>
            <li><span>YouTube</span><a href={links.youtube} target="_blank" rel="noreferrer">@MGIadvertising</a></li>
          </ul>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
