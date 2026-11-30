import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Performance } from "@/lib/cms-types";
import { formatDateTime, formatPremiere } from "@/lib/format";
import { upcomingDates } from "@/lib/performances";
import { ArrowIcon } from "./Icons";

type Props = {
  performance: Performance;
  locale: Locale;
  dict: Dictionary;
  headingLevel?: "h2" | "h3";
};

export function PerformanceCard({ performance: p, locale, dict, headingLevel: H = "h3" }: Props) {
  const past = p.status === "archive";
  const next = past ? undefined : upcomingDates(p)[0];
  const d = next ? formatDateTime(next.date, locale) : null;
  const href = `/${locale}/performances/${p.slug}`;

  const meta = [
    d ? (next?.timeUnknown ? d.weekday : `${d.weekday} · ${d.time}`) : past ? (p.premiere ? formatPremiere(p.premiere, locale, p.premiereYearOnly) : null) : dict.performances.inRepertoire,
    p.durationMinutes ? `${p.durationMinutes} ${dict.common.minutes}` : null,
  ].filter(Boolean);

  return (
    <article className="group relative flex h-full flex-col border border-line bg-surface transition-colors hover:border-fg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-fg">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={p.image.src}
          alt={p.image.alt[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          style={{ objectPosition: p.image.position ?? (p.hasPhoto ? "50% 40%" : "50% 20%") }}
          className={`object-cover transition-transform duration-700 group-hover:scale-105 ${past ? "grayscale" : ""}`}
        />
        {d ? (
          <div className="absolute top-0 left-0 flex flex-col items-center bg-accent px-3 py-2 text-accent-fg">
            <span className="font-display text-2xl leading-none font-bold">{d.day}</span>
            <span className="font-accent text-xs">{d.month}</span>
          </div>
        ) : (
          !past && <span className="font-accent absolute top-0 left-0 bg-accent px-3 py-1.5 text-xs text-accent-fg">{dict.performances.inRepertoire}</span>
        )}
        {p.ageRating && (
          <span className="font-accent absolute top-3 right-3 border border-white/70 bg-black/70 px-2 py-0.5 text-xs text-white">{p.ageRating}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {meta.length > 0 && <p className="eyebrow mb-2">{meta.join(" · ")}</p>}
        {p.cycle && <p className="font-accent mb-1 text-xs text-muted">{p.cycle[locale]}</p>}
        <H className="text-2xl font-bold">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {p.title[locale]}
          </Link>
        </H>
        <p className="font-accent mt-3 flex-1 text-sm text-muted">{p.summary?.[locale]}</p>
        <div className="font-accent mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
          <span className="font-semibold">
            {past ? "" : p.priceLabel ? p.priceLabel[locale] : d ? d.full : dict.performances.datesOnline}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold" aria-hidden="true">
            {dict.common.details} <ArrowIcon className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
