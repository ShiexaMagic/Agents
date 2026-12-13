import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Aperture } from '@/components/Aperture';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Marquee } from '@/components/Marquee';
import { ProjectCard } from '@/components/ProjectCard';
import { Timecode } from '@/components/Timecode';
import { Corners, Rec } from '@/components/Viewfinder';
import { isLocale, links, services, ui } from '@/lib/content';
import { getSite } from '@/lib/site';

const featuredOrder = [
  'radisson-red-if-tbilisi-had-a-color',
  'georgia-fashion-week-season-7',
  'georgian-combat-league',
  'x2-development-built-with-care',
  'mazda-for-your-safety',
  'edbf-dragon-boat-euro-cup-batumi-2025',
];

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  const { projects, clients, stats } = await getSite();
  // Projects marked "featured" in the admin come first (newest first), then the built-in picks.
  const picked = projects.filter((p) => p.featured && !featuredOrder.includes(p.slug));
  const featured = [...picked, ...featuredOrder.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean)].slice(0, 6);
  const half = Math.ceil(clients.length / 2);

  return (
    <>
      <Header lang={lang} />
      <main id="main">
        {/* HERO — the viewfinder */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-frame">
            <span className="letterbox-open" aria-hidden="true" />
            <Corners className="hero-corners" />
            <div className="hero-glow" aria-hidden="true" />
            <Aperture className="hero-iris" variant="blades" stroke="var(--red)" width={0.5} />
            <div className="hud hud-top">
              <Rec />
              <span className="hud-mid">{t.heroKicker}</span>
              <Timecode className="tc" />
            </div>
            <div className="hero-body">
              <h1 id="hero-title" className="hero-title">
                <span className="line"><span className="red">{t.heroTop}</span></span>
                <span className="line">{t.heroRest}</span>
              </h1>
              <div className="hero-foot">
                <p className="lead">{t.heroLead}</p>
                <div className="actions">
                  <a className="btn btn-red" href={links.dm} target="_blank" rel="noreferrer">
                    {t.ctaWrite} <span aria-hidden="true">↗</span>
                  </a>
                  <Link className="btn btn-ghost" href={`/${lang}/work`}>
                    {t.ctaWork} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="hud hud-bottom" aria-hidden="true">
              <span>{t.location}</span>
              <span className="hud-hide-sm">ZEISS · LUMIX</span>
              <span>SINCE 2014</span>
            </div>
          </div>
        </section>

        <Marquee className="band-red" items={[...t.marquee, ...t.marquee]} separator={<Aperture className="sep-ap" />} />

        {/* CLIENTS */}
        <section className="clients-section section" aria-labelledby="clients">
          <div className="wrap section-head">
            <h2 id="clients" className="h2">{t.clients}</h2>
            <p className="section-lead">{t.clientsLead}</p>
          </div>
          <ul className="sr-only">
            {clients.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <div aria-hidden="true">
            <Marquee className="clients-marquee" items={clients.slice(0, half)} separator="✦" />
            <Marquee className="clients-marquee" items={clients.slice(half)} separator="✦" reverse />
          </div>
        </section>

        {/* STATEMENT + numbers */}
        <section className="statement wrap section" aria-labelledby="approach">
          <p className="kicker" id="approach"><span className="kicker-dot" />{t.approach}</p>
          <p className="statement-text display">
            {t.statement.map((w, i) => (
              <span key={i} className={`st-word${i === 1 ? ' red' : ''}`}>{w} </span>
            ))}
          </p>
          <div className="statement-grid">
            <p className="lead">{t.statementText}</p>
            <dl className="stats">
              <div><dt>{t.stats.projects}</dt><dd>{stats.projects}</dd></div>
              <div><dt>{t.stats.clients}</dt><dd>{stats.clients}</dd></div>
              <div><dt>{t.stats.since}</dt><dd>{stats.since}</dd></div>
              <div><dt>{t.stats.posts}</dt><dd>{stats.posts}</dd></div>
            </dl>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="wrap section selected" aria-labelledby="selected">
          <div className="section-head">
            <h2 id="selected" className="h2">{t.selectedWork}</h2>
            <Link className="link-arrow" href={`/${lang}/work`}>
              {t.allWork} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="featured-grid">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} lang={lang} />
            ))}
          </div>
        </section>

        {/* LIVE */}
        <section className="live section" aria-labelledby="live-title">
          <div className="wrap live-inner">
            <div className="live-copy">
              <p className="kicker"><span className="kicker-dot is-live" />{t.liveKicker}</p>
              <h2 id="live-title" className="h2">{t.liveTitle}</h2>
              <p className="live-line">{t.liveLine}</p>
              <p className="lead">{t.liveText}</p>
              <Link className="btn btn-ghost" href={`/${lang}/work?cat=live`}>
                {t.liveCta} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="wall" aria-hidden="true">
              <div className="wall-pgm">
                <Corners />
                <span className="wall-tag tag-red">PGM</span>
                <span className="wall-tag tag-right">● LIVE</span>
                <Aperture className="wall-ap" stroke="rgb(255 255 255 / .9)" width={2} />
                <span className="wall-lower">
                  <b>MGI LIVE</b>
                  <span>Every Moment. Perfectly Captured.</span>
                </span>
              </div>
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className={`wall-cam wall-cam-${n}`}>
                  <span className="wall-tag">CAM {n}</span>
                </div>
              ))}
              <div className="wall-meters">
                {Array.from({ length: 12 }, (_, i) => (
                  <i key={i} style={{ ['--d' as string]: `${(i * 137) % 900}ms` }} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES — light section, like the brand banner */}
        <section className="services-section section" aria-labelledby="services">
          <div className="wrap">
            <div className="section-head">
              <h2 id="services" className="h2">{t.services}</h2>
              <p className="section-lead">{t.servicesLead}</p>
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

        {/* CTA */}
        <section className="cta wrap section" aria-labelledby="cta-title">
          <div className="cta-frame">
            <Corners />
            <div className="hud hud-top" aria-hidden="true">
              <Rec label="STBY" />
              <Timecode className="tc" />
            </div>
            <Aperture className="cta-iris" variant="blades" stroke="var(--red)" width={0.5} />
            <p className="kicker">{t.ctaKicker}</p>
            <h2 id="cta-title" className="cta-title display">{t.ctaTitle}</h2>
            <p className="lead">{t.ctaText}</p>
            <a className="btn btn-red btn-lg" href={links.dm} target="_blank" rel="noreferrer">
              {t.writeDm} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
