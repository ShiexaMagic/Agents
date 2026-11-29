import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { ArrowIcon } from "@/components/Icons";
import { Container } from "@/components/Section";
import { contact, site } from "@/content/site";
import { performances } from "@/content/performances";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDateTime, formatPremiere, formatPrice } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";
import { getPerformance, upcomingDates } from "@/lib/performances";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => performances.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/performances/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getPerformance(slug);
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
  const p = getPerformance(slug);
  if (!hasLocale(lang) || !p) notFound();
  const dict = getDictionary(lang);
  const isPast = p.status === "archive";
  const next = isPast ? [] : upcomingDates(p);
  const ticketUrl = p.ticketUrl || (isPast ? undefined : site.ticketsUrl);

  // Structured data for search engines (schema.org) — only for published dates.
  const jsonLd = next.map((date) => ({
    "@context": "https://schema.org",
    "@type": "TheaterEvent",
    name: p.title[lang],
    description: p.summary?.[lang],
    startDate: date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: `${siteUrl}${p.image.src}`,
    location: { "@type": "PerformingArtsTheater", name: site.fullName[lang], address: contact.address[lang] },
    organizer: { "@type": "TheaterGroup", name: site.fullName[lang], url: siteUrl },
    ...(ticketUrl && { offers: { "@type": "Offer", url: ticketUrl, priceCurrency: "GEL", ...(p.price !== undefined && { price: Array.isArray(p.price) ? p.price[0] : p.price }) } }),
  }));

  const facts: { label: string; value: string }[] = [];
  if (p.premiere) facts.push({ label: dict.performances.premiere, value: formatPremiere(p.premiere, lang) });
  if (p.stage) facts.push({ label: dict.performances.venue, value: p.stage[lang] });
  if (p.durationMinutes)
    facts.push({
      label: dict.performances.duration,
      value: `${p.durationMinutes} ${dict.common.minutes}${p.durationNote ? `, ${p.durationNote[lang]}` : ""}`,
    });
  if (p.ageRating) facts.push({ label: dict.performances.age, value: p.ageRating });
  if (!isPast && p.price !== undefined) facts.push({ label: dict.performances.price, value: formatPrice(p.price, dict, p.priceFrom) });

  return (
    <article>
      {jsonLd.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}
      <header className="relative border-b border-line">
        <div className="relative h-[42vh] min-h-72 w-full overflow-hidden sm:h-[56vh]">
          <Image src={p.image.src} alt={p.image.alt[lang]} fill priority sizes="100vw" className={`object-cover ${isPast ? "grayscale" : ""}`} />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        </div>
        <Container className="relative -mt-28 pb-12 sm:-mt-36">
          <Link href={`/${lang}/performances`} className="eyebrow inline-flex min-h-11 items-center gap-2 hover:text-fg">
            <ArrowIcon className="rotate-180" /> {dict.common.backTo}
          </Link>
          <h1 className="animate-fade-up mt-2 text-4xl font-bold sm:text-6xl">{p.title[lang]}</h1>
          {p.summary && <p className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">{p.summary[lang]}</p>}
        </Container>
      </header>

      <Container className="grid gap-14 py-14 sm:py-20 lg:grid-cols-[1.6fr_1fr]">
        <div>
          {p.description && (
            <div className="measure mb-14 space-y-5 text-lg">
              {p.description[lang].map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}

          {p.credits.length > 0 && (
            <section aria-labelledby="credits">
              <h2 id="credits" className="ink-underline text-2xl font-bold">
                {dict.performances.credits}
              </h2>
              <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {p.credits.map((c) => (
                  <div key={c.role.en + c.name.en} className="border-b border-line pb-3">
                    <dt className="eyebrow">{c.role[lang]}</dt>
                    <dd className="mt-1 text-lg font-semibold">{c.name[lang]}</dd>
                  </div>
                ))}
              </dl>
            </section>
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

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-line bg-surface p-6">
            {!isPast && <p className="eyebrow mb-4">{dict.performances.inRepertoire}</p>}
            {facts.length > 0 && (
              <dl className="space-y-4">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="eyebrow">{f.label}</dt>
                    <dd className="mt-1 font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {!isPast && (
              <div className={facts.length ? "mt-6 border-t border-line pt-6" : ""}>
                <p className="eyebrow">{dict.performances.nextDates}</p>
                {next.length > 0 ? (
                  <ul className="mt-2 divide-y divide-line border-y border-line">
                    {next.map((date) => {
                      const d = formatDateTime(date, lang);
                      return (
                        <li key={date} className="flex items-baseline justify-between gap-3 py-2">
                          <time dateTime={date} className="font-semibold">
                            {d.full}
                          </time>
                          <span className="text-sm text-muted">{`${d.weekday}, ${d.time}`}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="mt-1 font-semibold">{dict.performances.datesOnline}</p>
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
    </article>
  );
}
