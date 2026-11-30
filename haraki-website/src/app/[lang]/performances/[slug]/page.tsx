import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { ArrowIcon } from "@/components/Icons";
import { Container } from "@/components/Section";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { getPerformanceBySlug, getPerformances, getSeo, getSiteSettings } from "@/lib/cms";
import type { Img } from "@/lib/cms-types";
import type { Locale } from "@/i18n/config";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDateTime, formatDayMonth, formatIntermissions, formatPremiere } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { cycleSiblings, pastDatesByYear, upcomingDates } from "@/lib/performances";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 3600;
// New performances added in the admin render on first request (no rebuild needed).
export const dynamicParams = true;

export async function generateStaticParams() {
  const performances = await getPerformances();
  return locales.flatMap((lang) => performances.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/performances/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = await getPerformanceBySlug(slug);
  if (!hasLocale(lang) || !p) return {};
  return buildMetadata({
    locale: lang,
    path: `/performances/${slug}`,
    title: p.title[lang],
    description: p.summary?.[lang] ?? p.title[lang],
    image: { src: p.image.src, alt: p.image.alt[lang] },
  });
}

export default async function PerformancePage({ params }: PageProps<"/[lang]/performances/[slug]">) {
  const { lang, slug } = await params;
  const p = await getPerformanceBySlug(slug);
  if (!hasLocale(lang) || !p) notFound();
  const dict = getDictionary(lang);
  const [site, seo, all] = await Promise.all([getSiteSettings(), getSeo(), getPerformances()]);
  const past = pastDatesByYear(p);
  const siblings = cycleSiblings(all, p);
  const isPast = p.status === "archive";
  const next = isPast ? [] : upcomingDates(p);
  const ticketUrl = p.ticketUrl || (isPast ? undefined : site.ticketsUrl);

  // Structured data for search engines (schema.org) — only for published dates.
  const jsonLd = next.map(({ date, ticketUrl: dateTicketUrl }) => ({
    "@context": "https://schema.org",
    "@type": "TheaterEvent",
    name: p.title[lang],
    description: p.summary?.[lang],
    startDate: date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: p.image.large.startsWith("http") ? p.image.large : `${siteUrl}${p.image.large}`,
    location: { "@type": "PerformingArtsTheater", name: seo.siteName[lang], address: site.address[lang] },
    organizer: { "@type": "TheaterGroup", name: seo.siteName[lang], url: siteUrl },
    ...((dateTicketUrl || ticketUrl) && { offers: { "@type": "Offer", url: dateTicketUrl || ticketUrl, priceCurrency: "GEL" } }),
  }));

  // Stage photos for the photo strip (the cover first, so it can be opened large too).
  const photos = [...(p.hasPhoto ? [p.image] : []), ...p.gallery];

  const credits = [
    ...(p.textBy ? [{ role: { ka: dict.performances.textBy, en: dict.performances.textBy }, name: p.textBy }] : []),
    ...(p.director ? [{ role: { ka: dict.performances.director, en: dict.performances.director }, name: p.director }] : []),
    ...p.credits,
  ];

  const facts: { label: string; value: string }[] = [];
  if (p.premiere) facts.push({ label: dict.performances.premiere, value: formatPremiere(p.premiere, lang, p.premiereYearOnly) });
  if (p.durationMinutes)
    facts.push({
      label: dict.performances.duration,
      value: `${p.durationMinutes} ${dict.common.minutes}${p.intermissions !== undefined ? `, ${formatIntermissions(p.intermissions, dict)}` : ""}`,
    });
  if (p.ageRating) facts.push({ label: dict.performances.age, value: p.ageRating });
  if (!isPast && p.priceLabel) facts.push({ label: dict.performances.price, value: p.priceLabel[lang] });

  return (
    <article>
      {jsonLd.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}
      <header className="relative border-b border-line">
        <div className="relative h-[42vh] min-h-72 w-full overflow-hidden sm:h-[56vh]">
          <Image
            src={p.image.large}
            alt={p.image.alt[lang]}
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: p.image.position ?? "50% 35%" }}
            className={`object-cover ${isPast ? "grayscale" : ""} ${p.hasPhoto ? "" : "opacity-60 blur-sm"}`}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        </div>
        <Container className="relative -mt-28 pb-12 sm:-mt-36">
          <Link href={`/${lang}/performances`} className="eyebrow inline-flex min-h-11 items-center gap-2 hover:text-fg">
            <ArrowIcon className="rotate-180" /> {dict.common.backTo}
          </Link>
          <h1 className="animate-fade-up mt-2 text-4xl font-bold sm:text-6xl">{p.title[lang]}</h1>
          {p.summary && <p className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">{p.summary[lang]}</p>}
          {p.hasPhoto && p.image.credit && <p className="font-accent mt-4 text-xs text-muted">{p.image.credit[lang]}</p>}
        </Container>
      </header>

      <Container className="grid gap-14 py-14 sm:py-20 lg:grid-cols-[1.6fr_1fr]">
        <div>
          {p.description?.[lang] && (
            <RichText data={p.description[lang]!} className="rich-text measure mb-14 space-y-5 text-lg" />
          )}

          {credits.length > 0 && (
            <section aria-labelledby="credits">
              <h2 id="credits" className="ink-underline text-2xl font-bold">
                {dict.performances.credits}
              </h2>
              <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {credits.map((c) => (
                  <div key={c.role.en + c.name.en} className="border-b border-line pb-3">
                    <dt className="eyebrow">{c.role[lang]}</dt>
                    <dd className="mt-1 text-lg font-semibold">{c.name[lang]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {p.supporters && (
            <p className="mt-10 text-muted">
              <span className="eyebrow mr-2">{dict.performances.supporters}</span>
              {p.supporters[lang]}
            </p>
          )}

          {p.notes && p.notes.length > 0 && (
            <section aria-labelledby="notes" className="mt-14">
              <h2 id="notes" className="eyebrow mb-4">
                {dict.performances.goodToKnow}
              </h2>
              <ul className="space-y-2">
                {p.notes.map((n) => (
                  <li key={n.en} className="flex gap-3">
                    <span aria-hidden="true">—</span>
                    {n[lang]}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          {p.posters.length > 0 && (
            <div>
              <p className="eyebrow mb-3">{dict.performances.poster}</p>
              <Gallery items={toItems(p.posters, lang, p.title[lang])} labels={dict.gallery} layout="posters" />
            </div>
          )}
          <div className="border border-line bg-surface p-6">
            {!isPast && <p className="eyebrow mb-4">{dict.performances.inRepertoire}</p>}
            {facts.length > 0 && (
              <dl className="space-y-4">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="eyebrow">{f.label}</dt>
                    <dd className="font-accent mt-1">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {!isPast && (
              <div className={facts.length ? "mt-6 border-t border-line pt-6" : ""}>
                <p className="eyebrow">{dict.performances.nextDates}</p>
                {next.length > 0 ? (
                  <ul className="mt-2 divide-y divide-line border-y border-line">
                    {next.map(({ date, ticketUrl: dateUrl, note, timeUnknown }) => {
                      const d = formatDateTime(date, lang);
                      return (
                        <li key={date} className="flex flex-wrap items-baseline justify-between gap-x-3 py-2">
                          <time dateTime={date} className="font-semibold">
                            {d.full}
                          </time>
                          <span className="text-sm text-muted">{timeUnknown ? d.weekday : `${d.weekday}, ${d.time}`}</span>
                          {note && <span className="w-full text-sm text-muted">{note[lang]}</span>}
                          {dateUrl && (
                            <a href={dateUrl} target="_blank" rel="noopener noreferrer" className="font-accent w-full text-sm underline underline-offset-4">
                              {dict.common.buyTickets} <span className="sr-only">{dict.performances.opensNewTab}</span>
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="font-accent mt-1">{dict.performances.datesOnline}</p>
                )}
              </div>
            )}
            {ticketUrl && (
              <div className="mt-6">
                {p.soldOut ? (
                  <p className="border border-line py-3 text-center font-semibold text-muted">{dict.common.soldOut}</p>
                ) : (
                  <ButtonLink href={ticketUrl} external className="w-full" aria-label={`${dict.common.buyTickets}: ${p.title[lang]} ${dict.performances.opensNewTab}`}>
                    {dict.common.buyTickets} <ArrowIcon />
                  </ButtonLink>
                )}
              </div>
            )}
          </div>
        </aside>
      </Container>

      {past.length > 0 && (
        <section aria-labelledby="past-shows" className="border-t border-line py-14 sm:py-20">
          <Container>
            <h2 id="past-shows" className="ink-underline mb-8 text-2xl font-bold">
              {dict.performances.pastShows}
            </h2>
            <dl className="divide-y divide-line border-y border-line">
              {past.map(({ year, dates }) => (
                <div key={year} className="grid gap-2 py-4 sm:grid-cols-[6rem_1fr]">
                  <dt className="font-display text-2xl font-bold">{year}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1">
                      {dates.map((d) => (
                        <li key={d.date} className="font-accent text-sm">
                          <time dateTime={d.date}>{formatDayMonth(d.date, lang)}</time>
                          {d.note && <span className="text-muted"> — {d.note[lang]}</span>}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      {siblings.length > 0 && p.cycle && (
        <section aria-labelledby="cycle" className="theme-paper py-14 sm:py-20">
          <Container>
            <p className="eyebrow mb-3">{dict.performances.cycle}</p>
            <h2 id="cycle" className="ink-underline mb-8 text-2xl font-bold">
              {p.cycle[lang]}
            </h2>
            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((x) => (
                <li key={x.slug}>
                  <Link href={`/${lang}/performances/${x.slug}`} className="inline-flex min-h-11 items-center text-lg font-semibold underline-offset-4 hover:underline">
                    {x.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {photos.length > 0 && (
        <section aria-labelledby="perf-photos" className="border-t border-line py-14 sm:py-20">
          <Container>
            <h2 id="perf-photos" className="ink-underline mb-8 text-2xl font-bold">
              {dict.performances.photos}
            </h2>
            <Gallery items={toItems(photos, lang, p.title[lang])} labels={dict.gallery} layout="strip" />
          </Container>
        </section>
      )}
    </article>
  );
}

/** Images → lightbox items (alt text doubles as caption; credit shown in the lightbox). */
function toItems(images: Img[], lang: Locale, title: string): GalleryItem[] {
  return images.map((im) => ({
    src: im.src,
    large: im.large,
    alt: im.alt[lang] || title,
    caption: im.alt[lang] || title,
    width: im.width,
    height: im.height,
    position: im.position,
    credit: im.credit?.[lang],
  }));
}
