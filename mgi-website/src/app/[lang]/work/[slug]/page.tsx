import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CardArt } from '@/components/CardArt';
import { Caps } from '@/components/Caps';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { InstagramEmbed } from '@/components/InstagramEmbed';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { Corners, Rec } from '@/components/Viewfinder';
import {
  categories,
  formatDate,
  instagramUrl,
  isLocale,
  locales,
  projects,
  personName,
  stampDate,
  ui,
} from '@/lib/content';
import { getSite } from '@/lib/site';

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/work/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = (await getSite()).projects.find((x) => x.slug === slug);
  return isLocale(lang) && p ? { title: p.title[lang], description: p.summary[lang] } : {};
}

export default async function ProjectPage({ params }: PageProps<'/[lang]/work/[slug]'>) {
  const { lang, slug } = await params;
  const { projects: projectsByDate } = await getSite();
  const p = projectsByDate.find((x) => x.slug === slug);
  if (!isLocale(lang) || !p) notFound();
  const t = ui[lang];
  const i = projectsByDate.findIndex((x) => x.slug === p.slug);
  const next = projectsByDate[(i + 1) % projectsByDate.length];
  const yt = p.youtube ?? [];
  const fb = p.facebook ?? [];
  const count = yt.length + fb.length + p.posts.length;
  const total = String(count).padStart(2, '0');
  const sources = [yt.length ? 'YouTube' : '', fb.length ? 'Facebook' : '', p.posts.length ? 'Instagram' : ''].filter(Boolean).join(' · ');

  return (
    <>
      <Header lang={lang} path={`/work/${p.slug}`} />
      <main id="main">
        <article>
          <header className="project-head wrap">
            <Link href={`/${lang}/work`} className="back">
              <span aria-hidden="true">←</span> {t.backToWork}
            </Link>
            <div className="slate">
              <div className="slate-stripes" aria-hidden="true" />
              <dl className="slate-grid">
                <div><dt>{t.production}</dt><dd>MGI Production</dd></div>
                <div><dt>{t.client}</dt><dd>{p.client}</dd></div>
                <div><dt>{t.category}</dt><dd>{categories[p.category][lang]}</dd></div>
                <div><dt>{t.date}</dt><dd>{formatDate(p.date, lang)}</dd></div>
                <div><dt>{t.reels}</dt><dd>{total}</dd></div>
                <div className="slate-scene"><dt>№</dt><dd>{p.no}</dd></div>
              </dl>
            </div>
            <h1 className="project-title display"><Caps>{p.title[lang]}</Caps></h1>
            <p className="lead project-lead">{p.summary[lang]}</p>
          </header>

          <div className="project-visual wrap" aria-hidden="true">
            <div className="project-frame">
              <CardArt project={p} />
              <Corners />
              <div className="hud hud-top">
                <Rec />
                <span>{stampDate(p.date)}</span>
              </div>
              <div className="hud hud-bottom">
                <span>{p.client}</span>
                <span>MGI PRODUCTION</span>
              </div>
            </div>
          </div>

          <section className="wrap section-tight" aria-labelledby="reels">
            <div className="section-head">
              <h2 id="reels" className="h2">{t.reels}</h2>
              <p className="meta">{total} · {sources}</p>
            </div>
            {yt.length ? (
              <div className={`reels-wide reels-wide-${Math.min(yt.length, 2)}`}>
                {yt.map((id, n) => (
                  <YouTubeEmbed
                    key={id}
                    id={id}
                    title={`${p.title[lang]} — ${t.reel} ${n + 1}`}
                    label={`${t.reel} ${String(n + 1).padStart(2, '0')} / ${total}`}
                    linkText={t.watchOnYouTube}
                  />
                ))}
              </div>
            ) : null}
            {fb.length ? (
              <div className={`reels-wide reels-wide-${Math.min(fb.length, 2)}`}>
                {fb.map((href, n) => (
                  <figure key={href} className="reel reel-wide">
                    <figcaption className="reel-bar">
                      <span className="rec-dot" aria-hidden="true" />
                      <span>{`${t.reel} ${String(yt.length + n + 1).padStart(2, '0')} / ${total}`}</span>
                      <span className="reel-code">Facebook</span>
                    </figcaption>
                    <div className="reel-screen reel-screen-wide">
                      <Corners />
                      <iframe
                        className="yt-embed"
                        src={`https://www.facebook.com/plugins/video.php?show_text=false&href=${encodeURIComponent(href)}`}
                        title={`${p.title[lang]} — Facebook`}
                        loading="lazy"
                        allow="encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                      />
                    </div>
                    <a className="reel-link" href={href} target="_blank" rel="noreferrer">Facebook <span aria-hidden="true">↗</span></a>
                  </figure>
                ))}
              </div>
            ) : null}
            {p.link ? (
              <p><a className="reel-link" href={p.link} target="_blank" rel="noreferrer">{p.link.replace(/^https?:\/\/(www\.)?/, '').slice(0, 60)} <span aria-hidden="true">↗</span></a></p>
            ) : null}
            {p.posts.length ? (
            <div className={`reels reels-${Math.min(p.posts.length, 3)}`}>
              {p.posts.map((code, n) => (
                <InstagramEmbed
                  key={code}
                  code={code}
                  title={`${p.title[lang]} — ${t.reel} ${n + 1}`}
                  label={`${t.reel} ${String(yt.length + fb.length + n + 1).padStart(2, '0')} / ${total}`}
                  href={instagramUrl(code)}
                  linkText={t.watchOnInstagram}
                />
              ))}
            </div>
            ) : null}
          </section>

          {p.credits ? (
            <section className="end-credits section" aria-labelledby="credits">
              <h2 id="credits" className="kicker kicker-center">{t.credits}</h2>
              <dl>
                {p.credits.map((c) => (
                  <div key={c.role.en}>
                    <dt>{c.role[lang]}</dt>
                    {c.names.map((n) => (
                      <dd key={n}>{personName(n, lang)}</dd>
                    ))}
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
        </article>

        <nav className="next-project" aria-label={t.nextProject}>
          <Link href={`/${lang}/work/${next.slug}`} className="wrap">
            <span className="kicker">{t.nextProject} <span aria-hidden="true">→</span></span>
            <span className="next-title display"><Caps>{next.title[lang]}</Caps></span>
            <span className="meta">{categories[next.category][lang]} · {next.client}</span>
          </Link>
        </nav>
      </main>
      <Footer lang={lang} />
    </>
  );
}
