import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ProjectCard } from '@/components/ProjectCard';
import { clients, isLocale, links, projects, services, ui } from '@/lib/content';

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <Header lang={lang} />
      <main>
        <section className="hero">
          <h1>
            <span className="red">{t.heroTop}</span> {t.heroRest}
          </h1>
          <p className="lead">{t.heroLead}</p>
          <div className="actions">
            <a className="btn" href={links.dm} target="_blank" rel="noreferrer">{t.ctaWrite}</a>
            <Link className="btn ghost" href={`/${lang}/work`}>{t.ctaWork}</Link>
          </div>
        </section>

        <div className="band">{t.liveBand}</div>

        <section className="section">
          <h2>{t.services}</h2>
          <div className="services">
            {services.map((s, i) => (
              <article key={s.key}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title[lang]}</h3>
                <p>{s.text[lang]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>{t.selectedWork}</h2>
            <Link href={`/${lang}/work`}>{t.allWork} →</Link>
          </div>
          <div className="grid">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} lang={lang} />
            ))}
          </div>
        </section>

        <section className="section">
          <h2>{t.clients}</h2>
          <ul className="clients">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="cta">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <a className="btn light" href={links.dm} target="_blank" rel="noreferrer">{t.writeDm}</a>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
