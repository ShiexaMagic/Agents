import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { WorkGrid } from '@/components/WorkGrid';
import { isLocale, ui } from '@/lib/content';
import { getSite } from '@/lib/site';

export async function generateMetadata({ params }: PageProps<'/[lang]/work'>): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: ui[lang].workTitle, description: ui[lang].workLead } : {};
}

export default async function Work({ params }: PageProps<'/[lang]/work'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  const { projects: projectsByDate } = await getSite();
  return (
    <>
      <Header lang={lang} path="/work" />
      <main id="main">
        <section className="page-head wrap page-head-split">
          <p className="kicker"><span className="kicker-dot" />2014 — 2026</p>
          <div className="split">
            <h1 className="page-title display">
              {t.workTitle}
              <sup className="page-count">{projectsByDate.length}</sup>
            </h1>
            <p className="lead">{t.workLead}</p>
          </div>
        </section>
        <section className="wrap section-tight">
          <WorkGrid projects={projectsByDate} lang={lang} allLabel={t.all} filterLabel={t.filterLabel} />
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
