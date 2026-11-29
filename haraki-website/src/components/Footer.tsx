import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Localized, SiteSettings } from "@/lib/cms-types";
import { Logo } from "./Logo";
import { socialIcons } from "./Icons";
import type { NavItem } from "./Header";

export function Footer({
  locale,
  dict,
  items,
  contact,
  siteName,
  tagline,
}: {
  locale: Locale;
  dict: Dictionary;
  items: NavItem[];
  contact: SiteSettings;
  siteName: Localized;
  tagline: Localized;
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="theme-paper border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[auto_1fr_1fr_1fr] lg:px-8">
        <div className="flex items-start gap-5">
          <Logo className="h-36" label={siteName[locale]} />
          <p className="max-w-[12rem] pt-2 text-sm text-muted md:hidden">{tagline[locale]}</p>
        </div>

        <div>
          <h2 className="eyebrow mb-4">{dict.footer.explore}</h2>
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-accent inline-flex min-h-9 items-center hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow mb-4">{dict.footer.visit}</h2>
          <address className="space-y-2 not-italic">
            <p>{contact.address[locale]}</p>
            <p>
              <a href={`tel:${contact.phoneHref}`} className="hover:underline">
                {contact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="hover:underline">
                {contact.email}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="eyebrow mb-4">{dict.contact.hours}</h2>
          <dl className="font-accent space-y-1 text-sm">
            {contact.boxOffice.map((row) => (
              <div key={row.days.en} className="flex justify-between gap-4">
                <dt className="text-muted">{row.days[locale]}</dt>
                <dd className="whitespace-nowrap">{row.hours[locale]}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 flex gap-2" aria-label={dict.contact.social}>
            {contact.social.map((s) => {
              const Icon = socialIcons[s.network];
              return (
                <li key={s.network}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center border border-line transition-colors hover:bg-fg hover:text-bg"
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted sm:px-6 lg:px-8">
          © {year} {siteName[locale]}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
