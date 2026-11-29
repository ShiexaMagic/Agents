import type { Locale } from "@/i18n/config";
import type { VenueEvent } from "@/content/types";
import { Container } from "./Section";

/** "Also at Haraki" — a list of other recurring events at the venue (no dates). */
export function EventsStrip({ events, locale, title }: { events: VenueEvent[]; locale: Locale; title: string }) {
  if (!events.length) return null;
  return (
    <section aria-labelledby="venue-events" className="border-t border-line py-14 sm:py-20">
      <Container>
        <h2 id="venue-events" className="eyebrow mb-6">
          {title}
        </h2>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e) => (
            <li key={e.id} className="bg-bg p-5 sm:p-6">
              <p className="font-display text-xl font-bold">{e.title[locale]}</p>
              {e.text && <p className="mt-1 text-sm text-muted">{e.text[locale]}</p>}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
