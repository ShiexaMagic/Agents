import type { Performance } from "./cms-types";

/** Future show dates of a performance (empty when no exact dates are entered in the admin). */
export function upcomingDates(p: Performance, at = Date.now()) {
  return p.showDates.filter((d) => new Date(d.date).getTime() >= at).sort((a, b) => a.date.localeCompare(b.date));
}

/** Repertoire in admin order; productions with an upcoming date come first, sorted by that date. */
export function repertoireOf(all: Performance[], at = Date.now()) {
  const rep = all.filter((p) => p.status === "repertoire");
  const dated = rep.filter((p) => upcomingDates(p, at).length).sort((a, b) => upcomingDates(a, at)[0].date.localeCompare(upcomingDates(b, at)[0].date));
  return [...dated, ...rep.filter((p) => !upcomingDates(p, at).length)];
}

export function archiveOf(all: Performance[]) {
  return all.filter((p) => p.status === "archive");
}

/** Past show dates grouped by year (newest year first), for the compact "past performances" list. */
export function pastDatesByYear(p: Performance, at = Date.now()) {
  const past = p.showDates.filter((d) => new Date(d.date).getTime() < at).sort((a, b) => b.date.localeCompare(a.date));
  const years = new Map<string, typeof past>();
  for (const d of past) {
    const y = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Tbilisi" }).format(new Date(d.date));
    years.set(y, [...(years.get(y) ?? []), d]);
  }
  return [...years.entries()].map(([year, dates]) => ({ year, dates: dates.reverse() }));
}

/** Other parts of the same cycle (e.g. the Berserkers cycle), in admin order. */
export function cycleSiblings(all: Performance[], p: Performance) {
  if (!p.cycle) return [];
  return all.filter((x) => x.id !== p.id && x.cycle?.en === p.cycle?.en);
}
