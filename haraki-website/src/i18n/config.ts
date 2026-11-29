export const locales = ["ka", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ka";

export const localeNames: Record<Locale, { short: string; long: string }> = {
  ka: { short: "ქარ", long: "ქართული" },
  en: { short: "EN", long: "English" },
};

/** BCP-47 tags used for <html lang>, Intl formatting and Open Graph. */
export const localeTags: Record<Locale, { html: string; intl: string; og: string }> = {
  ka: { html: "ka", intl: "ka-GE", og: "ka_GE" },
  en: { html: "en", intl: "en-GB", og: "en_US" },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Replace (or add) the locale prefix of a pathname, keeping the rest of the path. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  if (parts[1] && hasLocale(parts[1])) {
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }
  return `/${target}${pathname === "/" ? "" : pathname}`;
}

export function localeFromPathname(pathname: string | null): Locale {
  const seg = pathname?.split("/")[1] ?? "";
  return hasLocale(seg) ? seg : defaultLocale;
}
