import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { history, isLocale, team, ui } from '@/lib/content';

export async function generateMetadata({ params }: PageProps<'/[lang]/about'>): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: ui[lang].aboutTitle } : {};
}

export default async function About({ params }: PageProps<'/[lang]/about'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  return (
    <>
      <Header lang={lang} path="/about" />
      <main>
        <section className="page-head">
          <h1>{t.aboutTitle}</h1>
          <p className="lead">{t.aboutLead}</p>
        </section>
        <section className="section">
          <h2>{t.history}</h2>
          <ol className="timeline">
            {history.map((h) => (
              <li key={h.year}>
                <span className="year">{h.year}</span>
                <div>
                  <h3>{h.title[lang]}</h3>
                  <p>{h.text[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="section">
          <h2>{t.team}</h2>
          <p className="muted">{t.teamLead}</p>
          <ul className="team">
            {team.map((m) => (
              <li key={m.name.en}>
                <span className="avatar" aria-hidden="true">{m.name[lang].slice(0, 1)}</span>
                <b>
                  {m.instagram ? (
                    <a href={`https://www.instagram.com/${m.instagram}/`} target="_blank" rel="noreferrer">{m.name[lang]}</a>
                  ) : (
                    m.name[lang]
                  )}
                </b>
                <span>{m.role[lang]}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
