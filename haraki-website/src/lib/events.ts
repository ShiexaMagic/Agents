import type { VenueEvent } from "./cms-types";

/** Start of "today" in Tbilisi — an event stays "upcoming" for its whole day. */
function startOfTodayTbilisi(now = Date.now()) {
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tbilisi" }).format(new Date(now));
  return new Date(`${ymd}T00:00:00+04:00`).getTime();
}

export function upcomingEvents(all: VenueEvent[], now = Date.now()) {
  const from = startOfTodayTbilisi(now);
  return all.filter((e) => e.date && new Date(e.date).getTime() >= from).sort((a, b) => a.date!.localeCompare(b.date!));
}

export function pastEvents(all: VenueEvent[], now = Date.now()) {
  const from = startOfTodayTbilisi(now);
  return all.filter((e) => !e.date || new Date(e.date).getTime() < from);
}
