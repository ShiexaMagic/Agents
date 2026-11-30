import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { EventsStrip } from "@/components/EventsStrip";
import { ArrowIcon } from "@/components/Icons";
import { PerformanceCard } from "@/components/PerformanceCard";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { getEvents, getPerformances, getSeo, getSeriesImages, getSiteSettings, pageTexts } from "@/lib/cms";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { upcomingEvents } from "@/lib/events";
import { archiveOf, repertoireOf } from "@/lib/performances";

export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/performances">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const performancesPage = pageTexts((await getSeo()).performances);
  return buildMetadata({
    locale: lang,
    path: "/performances",
    title: performancesPage.meta.title[lang],
    description: performancesPage.meta.description[lang],
  });
}

export default async function PerformancesPage({ params }: PageProps<"/[lang]/performances">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [all, venueEvents, site, seo] = await Promise.all([getPerformances(), getEvents(), getSiteSettings(), getSeo()]);
  const performancesPage = pageTexts(seo.performances);
  const repertoire = repertoireOf(all);
  const archive = archiveOf(all);

  return (
    <>
      <PageHeader eyebrow={dict.nav.performances} title={performancesPage.meta.title[lang]} intro={performancesPage.intro[lang]} />

      <section aria-labelledby="repertoire" className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="repertoire" title={dict.performances.upcoming} />
            <ButtonLink href={site.ticketsUrl} external variant="outline" className="mb-10 sm:mb-14" aria-label={`${dict.performances.allTickets} ${dict.performances.opensNewTab}`}>
              {dict.performances.allTickets} <ArrowIcon />
            </ButtonLink>
          </div>
          {repertoire.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {repertoire.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 3) * 100}>
                  <PerformanceCard performance={p} locale={lang} dict={dict} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="text-muted">{dict.performances.noUpcoming}</p>
          )}
        </Container>
      </section>

      {archive.length > 0 && (
        <section aria-labelledby="archive" className="theme-paper py-16 sm:py-24">
          <Container>
            <SectionHeading id="archive" title={dict.performances.past} />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {archive.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 3) * 100}>
                  <PerformanceCard performance={p} locale={lang} dict={dict} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <EventsStrip events={upcomingEvents(venueEvents)} locale={lang} dict={dict} seriesImages={await getSeriesImages()} />
    </>
  );
}
