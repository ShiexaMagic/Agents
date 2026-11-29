/**
 * GENERAL SITE SETTINGS & CONTACT DETAILS
 * ---------------------------------------
 * Everything marked PLACEHOLDER must be replaced with real data.
 * Each text has a `ka` (Georgian) and `en` (English) version.
 */
import type { Localized } from "./types";

export const site = {
  /** Short brand name used in the header, page titles and Open Graph. */
  name: "Haraki",
  /** Official full name. Georgian version is a PLACEHOLDER translation — please confirm. */
  fullName: {
    ka: "თეატრალური კომპანია ჰარაკი",
    en: "Theatre Company Haraki",
  } satisfies Localized,
  /** Shows the thin "demo content" bar at the top of every page. Set to false before launch. */
  showPlaceholderNotice: true,
  tagline: {
    ka: "თეატრი და თეატრალური სკოლა",
    en: "Theatre & Theatre School",
  } satisfies Localized,
  /** Default SEO description (used when a page has no own description). */
  description: {
    ka: "ჰარაკი — თეატრი და თეატრალური სკოლა თბილისში. სპექტაკლები, რეპერტუარი, სამსახიობო კურსები ბავშვებისა და მოზრდილებისთვის.",
    en: "Theatre Company Haraki — a theatre and theatre school in Tbilisi, Georgia. Performances, repertoire and acting courses for children and adults.",
  } satisfies Localized,
  foundedYear: 2019,
  /** General ticket page for all Haraki productions. */
  ticketsUrl: "https://biletebi.ge/haraki-theatre",
};

export const contact = {
  // Confirmed venue address
  address: {
    ka: "ვასილ პეტრიაშვილის ქ. 1, ღვინის ქარხანა N1, თბილისი",
    en: "1 Vasil Petriashvili St, Wine Factory N1, Tbilisi",
  } satisfies Localized,
  phone: "+995 32 200 00 00", // PLACEHOLDER
  /** Used for tel: links — digits only with leading + */
  phoneHref: "+995322000000", // PLACEHOLDER
  email: "theatrecompanyharaki@gmail.com",
  /** Map pin (latitude / longitude) — approximate position of Wine Factory N1; fine-tune if needed. */
  map: { lat: 41.7066, lng: 44.7846, zoom: 17 },
  boxOffice: [
    // PLACEHOLDER hours
    { days: { ka: "სამშაბათი – პარასკევი", en: "Tuesday – Friday" }, hours: "12:00 – 19:00" },
    { days: { ka: "შაბათი – კვირა", en: "Saturday – Sunday" }, hours: "11:00 – 20:00" },
    { days: { ka: "ორშაბათი", en: "Monday" }, hours: { ka: "დასვენება", en: "Closed" } },
  ] as { days: Localized; hours: string | Localized }[],
  boxOfficeNote: {
    ka: "სპექტაკლის დღეებში სალარო იხსნება დაწყებამდე 2 საათით ადრე.",
    en: "On performance days the box office opens 2 hours before curtain.",
  } satisfies Localized,
  // PLACEHOLDER links — replace with the real profiles, or delete lines you don't need.
  social: [
    { network: "facebook", label: "Facebook", url: "https://www.facebook.com/" },
    { network: "instagram", label: "Instagram", url: "https://www.instagram.com/" },
    { network: "youtube", label: "YouTube", url: "https://www.youtube.com/" },
    { network: "tiktok", label: "TikTok", url: "https://www.tiktok.com/" },
  ] as const,
};
