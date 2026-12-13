import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Aperture } from '@/components/Aperture';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { history, isLocale, services, team, ui } from '@/lib/content';
import { getSite } from '@/lib/site';

export async function generateMetadata({ params }: PageProps<'/[lang]/about'>): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: ui[lang].aboutTitle, description: ui[lang].aboutLead } : {};
}

export default async function About({ params }: PageProps<'/[lang]/about'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  const { stats } = await getSite();
  return (
    <>
      <Header lang={lang} path="/about" />
      <main id="main">
        <section className="page-head wrap about-head">
          <p className="kicker"><span className="kicker-dot" />{t.aboutTitle} · {t.aboutKicker}</p>
          <h1 className="page-title page-title-statement display">{t.aboutHeadline}</h1>
          <div className="about-intro">
            <p className="lead">{t.aboutLead}</p>
            <dl className="stats stats-compact">
              <div><dt>{t.stats.projects}</dt><dd>{stats.projects}</dd></div>
              <div><dt>{t.stats.clients}</dt><dd>{stats.clients}</dd></div>
              <div><dt>{t.stats.since}</dt><dd>{stats.since}</dd></div>
            </dl>
          </div>
        </section>

        <section className="section history-section" aria-labelledby="history">
          <div className="wrap section-head">
            <h2 id="history" className="h2">{t.history}</h2>
            <p className="meta">2014 → 2026</p>
          </div>
          <ol className="filmstrip wrap">
            {history.map((h, i) => (
              <li key={h.year} className="filmstrip-frame">
                <span className="fs-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}A</span>
                <span className="fs-year display">{h.year}</span>
                <h3 className="fs-title">{h.title[lang]}</h3>
                <p>{h.text[lang]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="services-section section" aria-labelledby="what">
          <div className="wrap">
            <div className="section-head">
              <h2 id="what" className="h2">{t.services}</h2>
              <p className="section-lead">{t.statement.join(' ')}</p>
            </div>
            <ol className="services">
              {services.map((s, i) => (
                <li key={s.key}>
                  <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="svc-title">{s.title[lang]}</h3>
                  <p className="svc-text">{s.text[lang]}</p>
                  <Aperture className="svc-ap" stroke="currentColor" width={4} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="team">
          <div className="section-head">
            <h2 id="team" className="h2">{t.team}</h2>
            <p className="section-lead">{t.teamLead}</p>
          </div>
          <ol className="team">
            {team.map((m, i) => (
              <li key={m.name.en}>
                <span className="team-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="team-name display">
                  {m.instagram ? (
                    <a href={`https://www.instagram.com/${m.instagram}/`} target="_blank" rel="noreferrer">
                      {m.name[lang]} <span className="team-ig">@{m.instagram} ↗</span>
                    </a>
                  ) : (
                    m.name[lang]
                  )}
                </span>
                <span className="team-role">{m.role[lang]}</span>
              </li>
            ))}
          </ol>
          <p className="gear meta">
            {t.gear}: <b>ZEISS</b> · <b>LUMIX</b>
          </p>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
