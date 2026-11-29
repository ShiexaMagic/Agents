import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PerformanceCard } from "@/components/PerformanceCard";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { performancesPage } from "@/content/pages";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { getPastPerformances, getUpcomingPerformances, upcomingDates } from "@/lib/performances";

export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/performances">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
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
  const upcoming = getUpcomingPerformances();
  const past = getPastPerformances();

  return (
    <>
      <PageHeader eyebrow={dict.nav.performances} title={performancesPage.meta.title[lang]} intro={performancesPage.intro[lang]} />

      <section aria-labelledby="upcoming" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="upcoming" title={dict.performances.upcoming} />
          {upcoming.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 3) * 100}>
                  <PerformanceCard performance={p} locale={lang} dict={dict} date={upcomingDates(p)[0]} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="text-muted">{dict.performances.noUpcoming}</p>
          )}
        </Container>
      </section>

      {past.length > 0 && (
        <section aria-labelledby="archive" className="theme-paper py-16 sm:py-24">
          <Container>
            <SectionHeading id="archive" title={dict.performances.past} />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {past.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 3) * 100}>
                  <PerformanceCard performance={p} locale={lang} dict={dict} date={[...p.dates].sort().at(-1)!} past />
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
