import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { EventItem } from "@/components/EventItem";
import { Gallery } from "@/components/Gallery";
import type { Img } from "@/lib/cms-types";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getEvents, getEventsPage } from "@/lib/cms";
import { pastEvents, upcomingEvents } from "@/lib/events";
import { formatDayMonth } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";

// Upcoming/past split depends on today's date.
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/events">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const page = await getEventsPage();
  return buildMetadata({
    locale: lang,
    path: "/events",
    title: page.seo.title[lang] || page.title[lang] || getDictionary(lang).events.title,
    description: page.seo.description[lang] || page.intro[lang],
  });
}

export default async function EventsPage({ params }: PageProps<"/[lang]/events">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [page, all] = await Promise.all([getEventsPage(), getEvents()]);
  const upcoming = upcomingEvents(all);
  const seriesImage = Object.fromEntries(page.series.filter((x) => x.image).map((x) => [x.key, x.image])) as Partial<Record<string, Img>>;
  const past = pastEvents(all);
  const pastByYear = new Map<string, typeof past>();
  for (const e of past) {
    const year = e.date ? new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Tbilisi" }).format(new Date(e.date)) : "—";
    pastByYear.set(year, [...(pastByYear.get(year) ?? []), e]);
  }

  return (
    <>
      <PageHeader eyebrow={dict.nav.events} title={page.title[lang] || dict.events.title} intro={page.intro[lang]} />

      <section aria-labelledby="upcoming-events" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="upcoming-events" title={dict.events.upcoming} />
          {upcoming.length ? (
            <ul className="border-t border-line">
              {upcoming.map((e) => (
                <li key={e.id}>
                  <EventItem event={e} locale={lang} dict={dict} fallbackImage={seriesImage[e.series]} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">{dict.events.noUpcoming}</p>
          )}
        </Container>
      </section>

      {page.series.length > 0 && (
        <section aria-labelledby="series" className="theme-paper py-16 sm:py-24">
          <Container>
            <SectionHeading id="series" title={dict.events.series} />
            <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
              {page.series.map((s, i) => (
                <Reveal as="li" key={s.key} delay={i * 100} className="flex flex-col bg-bg">
                  {s.image && (
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image
                        src={s.image.src}
                        alt={s.image.alt[lang]}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        style={{ objectPosition: s.image.position }}
                        className="object-cover grayscale"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl font-bold">{s.title[lang]}</h3>
                    {s.text && <p className="mt-3 text-muted">{s.text[lang]}</p>}
                    {s.price && <p className="font-accent mt-4 text-sm">{s.price[lang]}</p>}
                    {s.posters.length > 0 && (
                      <div className="mt-6">
                        <p className="eyebrow mb-2">{dict.events.posters}</p>
                        <Gallery
                          layout="thumbs"
                          labels={dict.gallery}
                          items={s.posters.map((pst) => ({
                            src: pst.src,
                            large: pst.large,
                            alt: pst.alt[lang] || s.title[lang],
                            caption: pst.alt[lang] || s.title[lang],
                            width: pst.width,
                            height: pst.height,
                            position: pst.position,
                            credit: pst.credit?.[lang],
                          }))}
                        />
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {past.length > 0 && (
        <section aria-labelledby="past-events" className="py-16 sm:py-24">
          <Container>
            <SectionHeading id="past-events" title={dict.events.archive} />
            <div className="space-y-10">
              {[...pastByYear.entries()]
                .sort(([a], [b]) => (a === "—" ? 1 : b === "—" ? -1 : b.localeCompare(a)))
                .map(([year, items]) => (
                  <div key={year} className="grid gap-4 md:grid-cols-[8rem_1fr]">
                    <h3 className="font-display text-3xl font-bold">{year}</h3>
                    <ul className="divide-y divide-line border-y border-line">
                      {items.map((e) => (
                        <li key={e.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-2">
                          <span className="font-accent w-44 shrink-0 text-sm text-muted">
                            {e.date ? formatDayMonth(e.date, lang) : e.dateNote?.[lang]}
                          </span>
                          <span className="font-semibold">{e.title[lang]}</span>
                          <span className="text-sm text-muted">{dict.events.seriesNames[e.series]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
