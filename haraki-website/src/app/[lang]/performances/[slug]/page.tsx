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
import { formatDateTime, formatPrice } from "@/lib/format";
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
    description: p.summary[lang],
    image: { src: p.image.src, alt: p.image.alt[lang] },
  });
}

export default async function PerformancePage({ params }: PageProps<"/[lang]/performances/[slug]">) {
  const { lang, slug } = await params;
  const p = getPerformance(slug);
  if (!hasLocale(lang) || !p) notFound();
  const dict = getDictionary(lang);
  const next = upcomingDates(p);
  const isPast = next.length === 0;
  const shownDates = isPast ? [...p.dates].sort().reverse() : next;

  // Structured data for search engines (schema.org Event)
  const jsonLd = next.map((date) => ({
    "@context": "https://schema.org",
    "@type": "TheaterEvent",
    name: p.title[lang],
    description: p.summary[lang],
    startDate: date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: `${siteUrl}${p.image.src}`,
    location: { "@type": "PerformingArtsTheater", name: site.fullName[lang], address: contact.address[lang] },
    organizer: { "@type": "TheaterGroup", name: site.fullName[lang], url: siteUrl },
    typicalAgeRange: p.ageRating,
    ...(p.ticketUrl && {
      offers: {
        "@type": "Offer",
        url: p.ticketUrl,
        priceCurrency: "GEL",
        price: Array.isArray(p.price) ? p.price[0] : p.price,
        availability: p.soldOut ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      },
    }),
  }));

  return (
    <article>
      {jsonLd.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}
      <header className="relative border-b border-line">
        <div className="relative h-[42vh] min-h-72 w-full overflow-hidden sm:h-[56vh]">
          <Image src={p.image.src} alt={p.image.alt[lang]} fill priority sizes="100vw" className={`object-cover ${isPast ? "grayscale" : ""}`} />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
        </div>
        <Container className="relative -mt-28 pb-12 sm:-mt-36">
          <Link href={`/${lang}/performances`} className="eyebrow inline-flex min-h-11 items-center gap-2 hover:text-fg">
            <ArrowIcon className="rotate-180" /> {dict.common.backTo}
          </Link>
          <h1 className="animate-fade-up mt-2 text-5xl font-black sm:text-7xl">{p.title[lang]}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">{p.summary[lang]}</p>
        </Container>
      </header>

      <Container className="grid gap-14 py-14 sm:py-20 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="space-y-5 text-lg">
            {p.description[lang].map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {p.credits.length > 0 && (
            <section aria-labelledby="credits" className="mt-14">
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
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-line bg-surface p-6">
            <dl className="space-y-4">
              <div>
                <dt className="eyebrow">{dict.performances.venue}</dt>
                <dd className="mt-1 font-semibold">{p.stage[lang]}</dd>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="eyebrow">{dict.performances.age}</dt>
                  <dd className="mt-1 font-semibold">{p.ageRating}</dd>
                </div>
                <div>
                  <dt className="eyebrow">{dict.performances.duration}</dt>
                  <dd className="mt-1 font-semibold">
                    {p.durationMinutes} {dict.common.minutes}
                  </dd>
                </div>
              </div>
              {!isPast && (
                <div>
                  <dt className="eyebrow">{dict.performances.price}</dt>
                  <dd className="mt-1 font-semibold">{formatPrice(p.price, dict)}</dd>
                </div>
              )}
              <div>
                <dt className="eyebrow">{isPast ? dict.performances.lastShown : dict.performances.nextDates}</dt>
                <dd>
                  <ul className="mt-2 divide-y divide-line border-y border-line">
                    {(isPast ? shownDates.slice(0, 1) : shownDates).map((date) => {
                      const d = formatDateTime(date, lang);
                      return (
                        <li key={date} className="flex items-baseline justify-between gap-3 py-2">
                          <time dateTime={date} className="font-semibold">
                            {d.full}
                          </time>
                          <span className="text-sm text-muted">
                            {isPast ? "" : `${d.weekday}, ${d.time}`}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            </dl>
            {!isPast && p.ticketUrl && (
              <div className="mt-6">
                {p.soldOut ? (
                  <p className="border border-line py-3 text-center font-semibold text-muted">{dict.common.soldOut}</p>
                ) : (
                  <ButtonLink href={p.ticketUrl} external className="w-full">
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
