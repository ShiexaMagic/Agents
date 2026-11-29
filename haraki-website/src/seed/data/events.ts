/**
 * OTHER EVENTS AT THE VENUE — shown as an "Also at Haraki" strip (no dates).
 * Source: Haraki public announcements. Add dates/links here if you want them shown.
 */
import type { VenueEvent } from "./types";

export const venueEvents: VenueEvent[] = [
  { id: "opus", title: { ka: "OPUS", en: "OPUS" }, text: { ka: "კლასიკური მუსიკის საღამოები", en: "Classical music evenings" } },
  { id: "screen-sounds", title: { ka: "Screen Sounds × HARAKI", en: "Screen Sounds × HARAKI" } },
  { id: "readings", title: { ka: "პოეზიისა და პიესების კითხვის საღამოები", en: "Poetry and play-reading nights" } },
  { id: "books", title: { ka: "წიგნების პრეზენტაციები", en: "Book presentations" } },
  {
    id: "cactus",
    title: { ka: "ექსპერიმენტული ოპერა „კაქტუსი“", en: "Experimental opera “Cactus”" },
    text: { ka: "გოეთეს ინსტიტუტის პროექტი, ნოემბერი 2025", en: "A Goethe-Institut Georgia project, November 2025" },
  },
];
