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

export function formatPrice(price: number | [number, number], dict: Dictionary, from = false) {
  if (price === 0) return dict.common.free;
  const unit = dict.common.gel;
  const fmt = (n: number) => `${n} ${unit}`;
  const text = Array.isArray(price) ? `${price[0]}–${fmt(price[1])}` : fmt(price);
  return from ? dict.common.fromPrice.replace("{price}", text) : text;
}

/** "2025-09-10" → "10 September 2025"; "2021" → "2021". */
export function formatPremiere(value: string, locale: Locale) {
  if (/^\d{4}$/.test(value)) return value;
  return formatDateTime(`${value}T12:00:00+04:00`, locale).full;
}

export function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
}
