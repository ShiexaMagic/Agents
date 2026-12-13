import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ProjectCard } from '@/components/ProjectCard';
import { isLocale, projects, ui } from '@/lib/content';

export async function generateMetadata({ params }: PageProps<'/[lang]/work'>): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: ui[lang].workTitle } : {};
}

export default async function Work({ params }: PageProps<'/[lang]/work'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  const sorted = [...projects].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Header lang={lang} path="/work" />
      <main>
        <section className="page-head">
          <h1>{t.workTitle}</h1>
          <p className="lead">{t.workLead}</p>
        </section>
        <section className="section">
          <div className="grid">
            {sorted.map((p) => (
              <ProjectCard key={p.slug} project={p} lang={lang} />
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
