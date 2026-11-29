import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { TeamMember } from "@/lib/cms-types";

export function TeamCard({ member: m, locale }: { member: TeamMember; locale: Locale }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
        {m.photo && (
          <Image
            src={m.photo.src}
            alt={m.photo.alt[locale]}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover grayscale transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <h3 className="mt-4 text-lg font-bold [overflow-wrap:anywhere] sm:text-xl">{m.name[locale]}</h3>
      <p className="eyebrow mt-1">{m.role[locale]}</p>
      {m.bio && <p className="mt-3 text-sm text-muted">{m.bio[locale]}</p>}
    </article>
  );
}
