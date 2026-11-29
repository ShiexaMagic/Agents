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
  foundedYear: 2012, // PLACEHOLDER
};

export const contact = {
  // PLACEHOLDER address
  address: {
    ka: "რუსთაველის გამზირი 00, თბილისი 0108, საქართველო",
    en: "00 Rustaveli Avenue, Tbilisi 0108, Georgia",
  } satisfies Localized,
  phone: "+995 32 200 00 00", // PLACEHOLDER
  /** Used for tel: links — digits only with leading + */
  phoneHref: "+995322000000", // PLACEHOLDER
  email: "info@haraki.ge", // PLACEHOLDER
  schoolEmail: "school@haraki.ge", // PLACEHOLDER
  /** Map pin (latitude / longitude). PLACEHOLDER: central Tbilisi. */
  map: { lat: 41.6977, lng: 44.799, zoom: 16 },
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
