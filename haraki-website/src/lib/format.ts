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

/** Premiere date → "10 September 2025" (or just "2021" when only the year should show). */
export function formatPremiere(iso: string, locale: Locale, yearOnly = false) {
  const d = new Date(iso);
  if (yearOnly) return new Intl.DateTimeFormat(localeTags[locale].intl, { year: "numeric", timeZone: TZ }).format(d).replace(/\D/g, "");
  return formatDateTime(iso, locale).full;
}

/** 0 → "no intermission", 1 → "one intermission", n → "n intermissions". */
export function formatIntermissions(n: number, dict: Dictionary) {
  if (n === 0) return dict.performances.noIntermission;
  if (n === 1) return dict.performances.oneIntermission;
  const words: Record<string, Record<number, string>> = { "with {n} intermissions": { 2: "two", 3: "three" }, "{n} ანტრაქტით": { 2: "ორი", 3: "სამი" } };
  const tpl = dict.performances.intermissions;
  return tpl.replace("{n}", words[tpl]?.[n] ?? String(n));
}

export function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
}

/** "10 September" / "10 სექტემბერი" — date without the year. */
export function formatDayMonth(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(localeTags[locale].intl, { day: "numeric", month: "long", timeZone: TZ }).format(new Date(iso));
}
