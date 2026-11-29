import { performances } from "@/content/performances";
import type { Performance } from "@/content/types";

/** Future dates of a performance (empty when no exact dates are published). */
export function upcomingDates(p: Performance, at = Date.now()) {
  return (p.dates ?? []).filter((d) => new Date(d).getTime() >= at).sort();
}

/**
 * Repertoire in the order of the content file; productions with a published upcoming
 * date come first, sorted by that date. (Pages re-render hourly, see `revalidate`.)
 */
export function getRepertoire(at = Date.now()) {
  const rep = performances.filter((p) => p.status === "repertoire");
  const dated = rep.filter((p) => upcomingDates(p, at).length).sort((a, b) => upcomingDates(a, at)[0].localeCompare(upcomingDates(b, at)[0]));
  return [...dated, ...rep.filter((p) => !upcomingDates(p, at).length)];
}

export function getArchive() {
  return performances.filter((p) => p.status === "archive");
}

export function getPerformance(slug: string) {
  return performances.find((p) => p.slug === slug);
}
