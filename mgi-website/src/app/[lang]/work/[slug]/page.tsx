import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { InstagramEmbed } from '@/components/InstagramEmbed';
import { categories, instagramUrl, isLocale, locales, projects, projectYear, ui } from '@/lib/content';

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/work/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return isLocale(lang) && p ? { title: p.title[lang], description: p.summary[lang] } : {};
}

export default async function ProjectPage({ params }: PageProps<'/[lang]/work/[slug]'>) {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!isLocale(lang) || !p) notFound();
  const t = ui[lang];
  return (
    <>
      <Header lang={lang} path={`/work/${p.slug}`} />
      <main>
        <section className="page-head">
          <Link href={`/${lang}/work`} className="back">{t.backToWork}</Link>
          <p className="eyebrow">{categories[p.category][lang]}</p>
          <h1>{p.title[lang]}</h1>
          <p className="lead">{p.summary[lang]}</p>
          <dl className="facts">
            <div><dt>{t.client}</dt><dd>{p.client}</dd></div>
            <div><dt>{t.year}</dt><dd>{projectYear(p)}</dd></div>
          </dl>
        </section>
        <section className="section embeds">
          {p.posts.map((code) => (
            <div key={code}>
              <InstagramEmbed code={code} title={p.title[lang]} />
              <a href={instagramUrl(code)} target="_blank" rel="noreferrer">{t.watchOnInstagram} ↗</a>
            </div>
          ))}
        </section>
        {p.credits ? (
          <section className="section">
            <h2>{t.credits}</h2>
            <dl className="credits">
              {p.credits.map((c) => (
                <div key={c.role.en}>
                  <dt>{c.role[lang]}</dt>
                  <dd>{c.names.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </main>
      <Footer lang={lang} />
    </>
  );
}
