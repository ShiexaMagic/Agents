import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Course } from "@/lib/cms-types";
import { EnrollButton } from "./EnrollButton";

export function CourseCard({ course: c, locale, dict, compact }: { course: Course; locale: Locale; dict: Dictionary; compact?: boolean }) {
  return (
    <article className="flex h-full flex-col border border-line bg-surface">
      {c.image ? (
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={c.image.src}
            alt={c.image.alt[locale]}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          {c.ageGroup[locale] && (
            <span className="font-accent absolute bottom-0 left-0 bg-accent px-3 py-1 text-xs text-accent-fg">{c.ageGroup[locale]}</span>
          )}
        </div>
      ) : (
        <div aria-hidden="true" className="h-1.5 bg-fg" />
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold">{c.name[locale]}</h3>
        {!compact && <p className="mt-3 text-muted">{c.description[locale]}</p>}
        <dl className="font-accent mt-4 flex-1 space-y-2 text-sm">
          {!c.image && c.ageGroup[locale] && (
            <div>
              <dt className="eyebrow">{dict.school.ageGroup}</dt>
              <dd>{c.ageGroup[locale]}</dd>
            </div>
          )}
          {c.schedule[locale] && (
            <div>
              <dt className="eyebrow">{dict.school.schedule}</dt>
              <dd>{c.schedule[locale]}</dd>
            </div>
          )}
          {!compact && c.teacher && (
            <div>
              <dt className="eyebrow">{dict.school.teacher}</dt>
              <dd>{c.teacher[locale]}</dd>
            </div>
          )}
          {c.priceMonthly !== undefined && (
            <div>
              <dt className="eyebrow">{dict.school.price}</dt>
              <dd className="font-semibold">
                {c.priceMonthly} {dict.common.gel} {dict.school.perMonth}
              </dd>
            </div>
          )}
        </dl>
        {!compact && c.enrollmentOpen && (
          <div className="mt-5">
            <EnrollButton course={c.slug} label={`${dict.school.enroll}: ${c.name[locale]}`}>
              {dict.school.enroll}
            </EnrollButton>
          </div>
        )}
      </div>
    </article>
  );
}
