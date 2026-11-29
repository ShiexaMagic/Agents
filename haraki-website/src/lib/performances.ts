import { performances } from "@/content/performances";
import type { Performance } from "@/content/types";

/** Pages that use this re-render at most every hour (ISR), so shows move to the archive automatically. */
function now() {
  return Date.now();
}

export function upcomingDates(p: Performance, at = now()) {
  return p.dates.filter((d) => new Date(d).getTime() >= at).sort();
}

export function getUpcomingPerformances(at = now()) {
  return performances
    .filter((p) => upcomingDates(p, at).length > 0)
    .sort((a, b) => upcomingDates(a, at)[0].localeCompare(upcomingDates(b, at)[0]));
}

export function getPastPerformances(at = now()) {
  return performances
    .filter((p) => upcomingDates(p, at).length === 0)
    .sort((a, b) => [...b.dates].sort().at(-1)!.localeCompare([...a.dates].sort().at(-1)!));
}

export function getPerformance(slug: string) {
  return performances.find((p) => p.slug === slug);
}
