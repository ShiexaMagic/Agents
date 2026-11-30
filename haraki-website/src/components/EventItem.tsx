import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { VenueEvent } from "@/lib/cms-types";
import { formatDateTime } from "@/lib/format";
import { ArrowIcon } from "./Icons";

/** One event as a row: date block · series · title · programme · price · links. */
export function EventItem({ event: e, locale, dict, compact }: { event: VenueEvent; locale: Locale; dict: Dictionary; compact?: boolean }) {
  const d = e.date ? formatDateTime(e.date, locale) : null;
  return (
    <article className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-line py-5 sm:grid-cols-[6rem_1fr_auto] sm:gap-6">
      <div className="flex flex-col items-center justify-center border border-fg px-2 py-3 text-center">
        {d ? (
          <>
            <span className="font-display text-3xl leading-none font-bold">{d.day}</span>
            <span className="font-accent mt-1 text-xs">{d.month}</span>
          </>
        ) : (
          <span className="font-accent text-xs">—</span>
        )}
      </div>
      <div className="min-w-0">
        <p className="eyebrow mb-1">
          {[dict.events.seriesNames[e.series], d ? `${d.weekday}${e.timeUnknown ? "" : ` · ${d.time}`}` : null, e.dateNote?.[locale]]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <h3 className="text-xl font-bold sm:text-2xl">{e.title[locale]}</h3>
        {!compact && e.text && <p className="mt-2 whitespace-pre-line text-muted">{e.text[locale]}</p>}
        {e.price && <p className="font-accent mt-2 text-sm">{e.price[locale]}</p>}
      </div>
      {(e.ticketUrl || e.link) && (
        <div className="col-span-2 flex flex-wrap items-start gap-3 sm:col-span-1 sm:flex-col sm:items-end">
          {e.ticketUrl && (
            <a href={e.ticketUrl} target="_blank" rel="noopener noreferrer" className="font-accent inline-flex min-h-11 items-center gap-2 border-2 border-fg px-4 text-sm hover:bg-fg hover:text-bg">
              {dict.events.tickets} <ArrowIcon />
              <span className="sr-only">{dict.performances.opensNewTab}</span>
            </a>
          )}
          {e.link && (
            <a href={e.link} target="_blank" rel="noopener noreferrer" className="font-accent inline-flex min-h-11 items-center text-sm underline underline-offset-4">
              {dict.events.moreInfo}
              <span className="sr-only">{dict.performances.opensNewTab}</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
