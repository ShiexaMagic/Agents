import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { CourseCard } from "@/components/CourseCard";
import { ArrowIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { PerformanceCard } from "@/components/PerformanceCard";
import { Reveal } from "@/components/Reveal";
import { Container, SectionHeading } from "@/components/Section";
import { getCourses, getEvents, getHomePage, getPerformances, getSeo, getSeriesImages, getSiteSettings } from "@/lib/cms";
import type { HomePage as HomeCms } from "@/lib/cms-types";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { upcomingEvents } from "@/lib/events";
import { repertoireOf } from "@/lib/performances";
import { EventsStrip } from "@/components/EventsStrip";

// Re-check hourly so past shows drop off the home page automatically.
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const home = shape(await getHomePage());
  return buildMetadata({
    locale: lang,
    path: "",
    title: home.meta.title[lang],
    description: home.meta.description[lang],
    absoluteTitle: true,
  });
}

/** Maps the "Home page" global from the admin to the structure used below. */
function shape(cms: HomeCms) {
  const s = cms.sections;
  const b = cms.bottom;
  return {
    meta: cms.seo,
    hero: cms.hero,
    upcoming: { eyebrow: s.repertoireEyebrow, title: s.repertoireTitle },
    quote: { text: s.principlesText, author: s.principlesLabel },
    stats: s.stats,
    school: { eyebrow: b.schoolEyebrow, title: b.schoolTitle, text: b.schoolText, cta: b.schoolCta },
    cta: { title: b.ctaTitle, text: b.ctaText, primary: b.ctaPrimary, secondary: b.ctaSecondary },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [cms, performances, courses, venueEvents, site, seo] = await Promise.all([
    getHomePage(),
    getPerformances(),
    getCourses(),
    getEvents(),
    getSiteSettings(),
    getSeo(),
  ]);
  const home = shape(cms);
  const upcoming = repertoireOf(performances).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(255,255,255,0.09),transparent_60%)]"
        />
        <Container className="relative grid items-center gap-10 py-12 sm:py-16 lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-[1.25fr_1fr] lg:py-20">
          <div className="order-2 lg:order-1">
            <p className="eyebrow animate-fade-up mb-5">{home.hero.eyebrow[lang]}</p>
            <h1 id="hero-title" className="animate-fade-up text-4xl font-bold sm:text-6xl lg:text-7xl" style={{ animationDelay: "120ms" }}>
              {home.hero.title[lang]}
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-lg text-muted sm:text-xl" style={{ animationDelay: "240ms" }}>
              {home.hero.text[lang]}
            </p>
            <div className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "360ms" }}>
              <ButtonLink href={`/${lang}/performances`}>{home.hero.primaryCta[lang]}</ButtonLink>
              <ButtonLink href={`/${lang}/events`} variant="outline">
                {home.hero.secondaryCta[lang]}
              </ButtonLink>
            </div>
          </div>
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <Logo label={seo.siteName[lang]} className="animate-ink h-80 sm:h-[26rem] lg:h-[min(72dvh,40rem)]" />
          </div>
        </Container>
      </section>

      {/* UPCOMING */}
      <section aria-labelledby="upcoming-title" className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="upcoming-title" eyebrow={home.upcoming.eyebrow[lang]} title={home.upcoming.title[lang]} />
            <ButtonLink href={`/${lang}/performances`} variant="ghost" className="mb-10 sm:mb-14">
              {dict.common.viewAll} <ArrowIcon />
            </ButtonLink>
          </div>
          {upcoming.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 100}>
                  <PerformanceCard performance={p} locale={lang} dict={dict} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="text-muted">{dict.performances.noUpcoming}</p>
          )}
        </Container>
      </section>

      {/* QUOTE + STATS */}
      <section aria-label={home.quote.author[lang]} className="theme-paper py-20 sm:py-28">
        <Container className={`grid gap-14 lg:items-center ${home.stats.length ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}>
          <Reveal>
            <h2 className="eyebrow mb-6">{home.quote.author[lang]}</h2>
            <p className="font-display text-4xl leading-tight font-bold sm:text-6xl">{home.quote.text[lang]}</p>
          </Reveal>
          {home.stats.length > 0 && (
            <dl className="grid gap-6 border-t-2 sm:grid-cols-3 sm:gap-4 border-fg pt-8 lg:grid-cols-1 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-10">
              {home.stats.map((s, i) => (
                <Reveal key={s.value} delay={i * 120} className="flex min-w-0 flex-col">
                  <dt className="order-2 text-sm text-muted">{s.label[lang]}</dt>
                  <dd className="order-1 font-display text-4xl font-bold sm:text-6xl">{s.value}</dd>
                </Reveal>
              ))}
            </dl>
          )}
        </Container>
      </section>

      {/* SCHOOL TEASER */}
      <section aria-labelledby="school-title" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <SectionHeading id="school-title" eyebrow={home.school.eyebrow[lang]} title={home.school.title[lang]}>
              {home.school.text[lang]}
            </SectionHeading>
            <ButtonLink href={`/${lang}/school`} variant="outline">
              {home.school.cta[lang]}
            </ButtonLink>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3">
            {courses.slice(0, 3).map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 100}>
                <CourseCard course={c} locale={lang} dict={dict} compact />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <EventsStrip events={upcomingEvents(venueEvents)} locale={lang} dict={dict} seriesImages={await getSeriesImages()} />

      {/* CALL TO ACTION */}
      <section aria-labelledby="cta-title" className="border-t border-line">
        <Container className="flex flex-col items-start justify-between gap-8 py-20 sm:py-24 lg:flex-row lg:items-center">
          <Reveal>
            <h2 id="cta-title" className="text-4xl font-bold sm:text-5xl">
              {home.cta.title[lang]}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted">{home.cta.text[lang]}</p>
          </Reveal>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink
              href={site.ticketsUrl}
              external
              aria-label={`${home.cta.primary[lang]} — biletebi.ge ${dict.performances.opensNewTab}`}
            >
              {home.cta.primary[lang]} <ArrowIcon />
            </ButtonLink>
            <ButtonLink href={`/${lang}/contact`} variant="outline">
              {home.cta.secondary[lang]}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
