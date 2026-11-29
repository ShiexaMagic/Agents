import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Performance } from "@/content/types";
import { formatDateTime, formatPrice } from "@/lib/format";
import { ArrowIcon } from "./Icons";

type Props = {
  performance: Performance;
  locale: Locale;
  dict: Dictionary;
  /** The date to highlight (next upcoming, or last shown for archive items). */
  date: string;
  past?: boolean;
  headingLevel?: "h2" | "h3";
};

export function PerformanceCard({ performance: p, locale, dict, date, past, headingLevel: H = "h3" }: Props) {
  const d = formatDateTime(date, locale);
  const href = `/${locale}/performances/${p.slug}`;
  return (
    <article className="group relative flex h-full flex-col border border-line bg-surface transition-colors hover:border-fg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-fg">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={p.image.src}
          alt={p.image.alt[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-700 group-hover:scale-105 ${past ? "grayscale" : ""}`}
        />
        <div className="absolute top-0 left-0 flex flex-col items-center bg-accent px-3 py-2 text-accent-fg">
          <span className="font-display text-2xl leading-none font-black">{d.day}</span>
          <span className="text-xs font-semibold">{d.month}</span>
        </div>
        <span className="absolute top-3 right-3 border border-white/70 bg-black/70 px-2 py-0.5 text-xs font-bold text-white">
          {p.ageRating}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow mb-2">
          {past ? `${dict.performances.lastShown}: ${d.full}` : `${d.weekday} · ${d.time}`} · {p.stage[locale]}
        </p>
        <H className="text-2xl font-bold">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {p.title[locale]}
          </Link>
        </H>
        <p className="mt-3 flex-1 text-muted">{p.summary[locale]}</p>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
          <span className="font-semibold">{past ? `${p.durationMinutes} ${dict.common.minutes}` : formatPrice(p.price, dict)}</span>
          <span className="inline-flex items-center gap-1 font-semibold" aria-hidden="true">
            {dict.common.details} <ArrowIcon className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
