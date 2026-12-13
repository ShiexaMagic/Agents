import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { TruckSpin } from '@/components/TruckSpin';
import { contacts, isLocale, links, live, telHref, ui } from '@/lib/content';

export async function generateMetadata({ params }: PageProps<'/[lang]/live'>): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: ui[lang].nav.live, description: live.lead[lang] } : {};
}

export default async function Live({ params }: PageProps<'/[lang]/live'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];
  return (
    <>
      <Header lang={lang} path="/live" />
      <main id="main">
        <section className="page-head wrap live-head">
          <p className="kicker"><span className="kicker-dot" />{live.kicker[lang]}</p>
          <h1 className="page-title page-title-statement display">{live.title[lang]}</h1>
          <p className="lead">{live.lead[lang]}</p>
        </section>

        <TruckSpin
          poster="/live/mgi-truck.jpg"
          hint={live.scroll[lang]}
          figures={live.figures.map((f) => ({ value: f.value, label: f.label[lang] }))}
        />
        <p className="wrap model-credit">{live.modelCredit[lang]}</p>

        <section className="section wrap" aria-labelledby="kit">
          <div className="section-head">
            <h2 id="kit" className="h2">{live.kitTitle[lang]}</h2>
          </div>
          <div className="kit">
            {live.kit.map((g, i) => (
              <div key={g.title.en} className="kit-group">
                <p className="kit-num">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="kit-title display">{g.title[lang]}</h3>
                <ul>
                  {g.items.map((it) => <li key={it.en}>{it[lang]}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section fields-section" aria-labelledby="fields">
          <div className="wrap">
            <div className="section-head">
              <h2 id="fields" className="h2">{live.fieldsTitle[lang]}</h2>
            </div>
            <ol className="fields">
              {live.fields.map((f, i) => (
                <li key={f.en}>
                  <span className="field-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="field-name display">{f[lang]}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section wrap live-cta" aria-labelledby="plan">
          <h2 id="plan" className="h2">{live.ctaTitle[lang]}</h2>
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
          <a className="btn btn-red btn-lg" href={links.dm} target="_blank" rel="noreferrer">
            {t.writeDm} <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
