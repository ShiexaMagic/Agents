import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const TZ = "Asia/Tbilisi";

export function formatDateTime(iso: string, locale: Locale) {
  const d = new Date(iso);
  const tag = localeTags[locale].intl;
  return {
    day: new Intl.DateTimeFormat(tag, { day: "numeric", timeZone: TZ }).format(d),
    month: new Intl.DateTimeFormat(tag, { month: "short", timeZone: TZ }).format(d),
    weekday: new Intl.DateTimeFormat(tag, { weekday: "long", timeZone: TZ }).format(d),
    full: new Intl.DateTimeFormat(tag, { day: "numeric", month: "long", year: "numeric", timeZone: TZ }).format(d),
    time: new Intl.DateTimeFormat(tag, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ }).format(d),
  };
}

export function formatPrice(price: number | [number, number], dict: Dictionary) {
  if (price === 0) return dict.common.free;
  const unit = dict.common.gel;
  const fmt = (n: number) => `${n} ${unit}`;
  return Array.isArray(price) ? `${price[0]}–${fmt(price[1])}` : fmt(price);
}

export function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
}
