import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { EventSeries, Img, VenueEvent } from "@/lib/cms-types";
import { ButtonLink } from "./Button";
import { EventItem } from "./EventItem";
import { ArrowIcon } from "./Icons";
import { Container, SectionHeading } from "./Section";

/** Next upcoming events (concerts, OPUS, film club…) with a link to the Events page. Hidden when none. */
export function EventsStrip({
  events,
  locale,
  dict,
  limit = 3,
  seriesImages = {},
}: {
  events: VenueEvent[];
  locale: Locale;
  dict: Dictionary;
  limit?: number;
  seriesImages?: Partial<Record<EventSeries, Img>>;
}) {
  if (!events.length) return null;
  return (
    <section aria-labelledby="venue-events" className="border-t border-line py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="venue-events" eyebrow={dict.performances.alsoAtHaraki} title={dict.events.upcoming} />
          <ButtonLink href={`/${locale}/events`} variant="ghost" className="mb-10 sm:mb-14">
            {dict.events.allEvents} <ArrowIcon />
          </ButtonLink>
        </div>
        <ul className="border-t border-line">
          {events.slice(0, limit).map((e) => (
            <li key={e.id}>
              <EventItem event={e} locale={locale} dict={dict} compact fallbackImage={seriesImages[e.series]} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
