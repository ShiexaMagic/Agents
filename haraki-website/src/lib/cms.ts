/* eslint-disable @typescript-eslint/no-explicit-any -- documents are fetched with locale "all" and mapped below */
import "server-only";
import config from "@payload-config";
import { getPayload } from "payload";
import { cache } from "react";
import { siteUrl } from "./site-url";
import type {
  AboutPage,
  Course,
  EventsPage,
  GalleryPhoto,
  GalleryVideo,
  HomePage,
  Img,
  Localized,
  PageMeta,
  Performance,
  Product,
  SchoolPage,
  Seo,
  SiteSettings,
  TeamMember,
  VenueEvent,
} from "./cms-types";

/**
 * Data access for the public website — Payload Local API (no HTTP round-trip).
 * Everything is read with `locale: "all"` and mapped to { ka, en } values with Georgian fallback,
 * so components can switch language without a second query.
 */
export const getPayloadClient = cache(() => getPayload({ config }));

// ---------- mapping helpers ----------
const str = (v: any): string => (typeof v === "string" ? v : v == null ? "" : String(v));

/** Localized value → { ka, en } with fallback to Georgian (and vice versa). */
export function L(v: any): Localized {
  if (v == null || typeof v !== "object") return { ka: str(v), en: str(v) };
  const ka = str(v.ka) || str(v.en);
  return { ka, en: str(v.en) || ka };
}
const optL = (v: any): Localized | undefined => {
  const x = L(v);
  return x.ka || x.en ? x : undefined;
};
const paragraphs = (v: any): Localized<string[]> => {
  const x = L(v);
  const split = (s: string) => s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return { ka: split(x.ka), en: split(x.en) };
};

/** Neutral image (logo on dark grey) used wherever a performance or product has no photo yet. */
export const PLACEHOLDER_IMG: Img = { src: "/images/placeholder.svg", large: "/images/placeholder.svg", alt: { ka: "", en: "" }, width: 1200, height: 800 };

/**
 * On Vercel, files stored on the server's local disk (URL /cms-api/media/file/…) do not exist — they
 * were written on a build machine or a short-lived function. Treat them as missing so the page shows
 * the placeholder instead of a broken image. (Happens when no valid BLOB_READ_WRITE_TOKEN is set.)
 */
const localFilesUnavailable = Boolean(process.env.VERCEL);

/** Payload returns absolute URLs for local files (http://site/cms-api/media/…); next/image needs them relative. */
function mediaUrl(url: string) {
  return url.startsWith(siteUrl) ? url.slice(siteUrl.length) || "/" : url.replace(/^https?:\/\/localhost(:\d+)?/, "");
}

export function img(media: any): Img | undefined {
  if (!media || typeof media !== "object" || !media.url) return undefined;
  if (localFilesUnavailable && mediaUrl(media.url).startsWith("/cms-api/media/file/")) return undefined;
  const card = media.sizes?.card?.url ? media.sizes.card : null;
  const hero = media.sizes?.hero?.url ? media.sizes.hero : null;
  return {
    src: mediaUrl(card?.url ?? media.url),
    large: mediaUrl(hero?.url ?? media.url),
    alt: L(media.alt),
    width: card?.width ?? media.width ?? 1200,
    height: card?.height ?? media.height ?? 800,
    position: typeof media.focalX === "number" && typeof media.focalY === "number" ? `${media.focalX}% ${media.focalY}%` : undefined,
    credit: optL(media.credit),
  };
}

function mapPerformance(d: any): Performance {
  const posters = (d.posters ?? []).map(img).filter(Boolean) as Img[];
  const description = d.description && typeof d.description === "object" && !("root" in d.description) ? d.description : null;
  return {
    id: d.id,
    slug: d.slug,
    title: L(d.title),
    status: d.status,
    summary: optL(d.summary),
    description: description ? { ka: description.ka ?? description.en ?? null, en: description.en ?? description.ka ?? null } : undefined,
    textBy: optL(d.textBy),
    director: optL(d.director),
    durationMinutes: d.durationMinutes ?? undefined,
    intermissions: d.intermissions ?? undefined,
    ageRating: d.ageRating || undefined,
    priceLabel: optL(d.priceLabel),
    premiere: d.premiereDate || undefined,
    premiereYearOnly: Boolean(d.premiereYearOnly),
    ticketUrl: d.ticketUrl || undefined,
    soldOut: Boolean(d.soldOut),
    showDates: (d.showDates ?? []).map((s: any) => ({ date: s.date, ticketUrl: s.ticketUrl || undefined, note: optL(s.note), timeUnknown: Boolean(s.timeUnknown) })),
    cycle: optL(d.cycle),
    supporters: optL(d.supporters),
    notes: (d.notes ?? []).map((n: any) => L(n.text)),
    credits: (d.credits ?? []).map((c: any) => ({ role: L(c.role), name: L(c.name) })),
    image: img(d.cover) ?? posters[0] ?? PLACEHOLDER_IMG,
    hasPhoto: Boolean(img(d.cover)),
    gallery: (d.gallery ?? []).map(img).filter(Boolean) as Img[],
    posters,
  };
}

function mapProduct(d: any): Product {
  return {
    id: d.id,
    slug: d.slug,
    category: d.category,
    title: L(d.title),
    creator: L(d.creator),
    description: paragraphs(d.description),
    format: L(d.format),
    price: Number(d.price ?? 0),
    stock: Number(d.stock ?? 0),
    images: (d.images ?? []).map(img).filter(Boolean) as Img[],
  };
}

// ---------- collections ----------
export const getPerformances = cache(async (): Promise<Performance[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "performances",
    locale: "all",
    depth: 1,
    limit: 200,
    sort: "_order",
    where: { status: { not_equals: "hidden" } },
  });
  return res.docs.map(mapPerformance);
});

export const getPerformanceBySlug = cache(async (slug: string) => {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "performances",
    locale: "all",
    depth: 1,
    limit: 1,
    where: { and: [{ slug: { equals: slug } }, { status: { not_equals: "hidden" } }] },
  });
  return res.docs[0] ? mapPerformance(res.docs[0]) : null;
});

/** All visible events, newest first (events without a date at the end). */
export const getEvents = cache(async (): Promise<VenueEvent[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({ collection: "events", locale: "all", depth: 1, limit: 500, sort: "-date", where: { active: { equals: true } } });
  return res.docs.map((d: any) => ({
    id: d.id,
    title: L(d.title),
    text: optL(d.text),
    series: d.series ?? "other",
    date: d.date || undefined,
    timeUnknown: Boolean(d.timeUnknown),
    dateNote: optL(d.dateNote),
    price: optL(d.price),
    ticketUrl: d.ticketUrl || undefined,
    link: d.link || undefined,
    image: img(d.image),
    poster: img(d.poster),
  }));
});

export const getEventsPage = cache(async (): Promise<EventsPage> => {
  const payload = await getPayloadClient();
  const d: any = await payload.findGlobal({ slug: "events-page", locale: "all", depth: 1 });
  return {
    title: L(d.title),
    intro: L(d.intro),
    series: (d.series ?? []).map((s: any) => ({
      key: s.key,
      title: L(s.title),
      text: optL(s.text),
      price: optL(s.price),
      image: img(s.image),
      posters: (s.posters ?? []).map(img).filter(Boolean) as Img[],
    })),
    seo: seoOf(d.seo),
  };
});

export const getTeam = cache(async (): Promise<TeamMember[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({ collection: "team-members", locale: "all", depth: 1, limit: 200, sort: "_order" });
  return res.docs.map((d: any) => ({
    id: d.id,
    name: L(d.name),
    role: L(d.role),
    groups: Array.isArray(d.group) ? d.group : d.group ? [d.group] : [],
    bio: optL(d.bio),
    photo: img(d.photo),
  }));
});

export const getCourses = cache(async (): Promise<Course[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({ collection: "courses", locale: "all", depth: 1, limit: 100, sort: "_order" });
  return res.docs.map((d: any) => ({
    id: d.id,
    slug: d.slug,
    name: L(d.name),
    ageGroup: L(d.ageGroup),
    schedule: L(d.schedule),
    teacher: d.teacher && typeof d.teacher === "object" ? L(d.teacher.name) : undefined,
    priceMonthly: d.price ?? undefined,
    description: L(d.description),
    image: img(d.image),
    enrollmentOpen: d.enrollmentOpen !== false,
  }));
});

export const getProducts = cache(async (): Promise<Product[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({ collection: "products", locale: "all", depth: 1, limit: 200, sort: "_order", where: { active: { equals: true } } });
  return res.docs.map(mapProduct);
});

export const getProductBySlug = cache(async (slug: string) => {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "products",
    locale: "all",
    depth: 1,
    limit: 1,
    where: { and: [{ slug: { equals: slug } }, { active: { equals: true } }] },
  });
  return res.docs[0] ? mapProduct(res.docs[0]) : null;
});

export const getGallery = cache(async (): Promise<{ photos: GalleryPhoto[]; videos: GalleryVideo[] }> => {
  const payload = await getPayloadClient();
  const [photos, videos] = await Promise.all([
    payload.find({ collection: "gallery-photos", locale: "all", depth: 1, limit: 200, sort: "_order" }),
    payload.find({ collection: "videos", locale: "all", depth: 1, limit: 50, sort: "_order" }),
  ]);
  return {
    photos: photos.docs
      .map((d: any) => ({ id: d.id, image: img(d.image) as Img, caption: L(d.caption) }))
      .filter((p) => p.image),
    videos: videos.docs.map((d: any) => ({ id: d.id, youtubeId: d.youtube, title: L(d.title), poster: img(d.poster)?.src })),
  };
});

// ---------- globals ----------
export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const payload = await getPayloadClient();
  const d: any = await payload.findGlobal({ slug: "site-settings", locale: "all" });
  const labels = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok" } as const;
  return {
    address: L(d.address),
    phone: str(d.phone),
    phoneHref: str(d.phone).replace(/[^\d+]/g, ""),
    email: str(d.email),
    notificationEmail: str(d.notificationEmail) || str(d.email),
    boxOffice: (d.boxOffice ?? []).map((r: any) => ({ days: L(r.days), hours: L(r.hours) })),
    boxOfficeNote: optL(d.boxOfficeNote),
    social: (d.social ?? []).map((s: any) => ({ network: s.network, url: s.url, label: labels[s.network as keyof typeof labels] ?? s.network })),
    map: { lat: Number(d.map?.lat ?? 41.7066), lng: Number(d.map?.lng ?? 44.7846), zoom: Number(d.map?.zoom ?? 17) },
    ticketsUrl: str(d.ticketsUrl) || "https://biletebi.ge/haraki-theatre",
    showNotice: Boolean(d.showNotice),
    noticeText: optL(d.noticeText),
    shop: {
      courierFee: Number(d.courierFee ?? 0),
      freeCourierFrom: Number(d.freeCourierFrom ?? 0),
      maxQuantityPerItem: Number(d.maxQuantityPerItem ?? 10),
      pickupInfo: L(d.pickupInfo),
      courierInfo: L(d.courierInfo),
      bank: { recipient: str(d.bank?.recipient), bankName: L(d.bank?.bankName), iban: str(d.bank?.iban) },
    },
  };
});

const meta = (m: any): PageMeta => ({ title: L(m?.title), description: L(m?.description), intro: L(m?.intro) });
const seoOf = (m: any) => ({ title: L(m?.title), description: L(m?.description) });

export const getSeo = cache(async (): Promise<Seo> => {
  const payload = await getPayloadClient();
  const d: any = await payload.findGlobal({ slug: "seo", locale: "all", depth: 1 });
  return {
    siteName: L(d.siteName),
    tagline: L(d.tagline),
    siteDescription: L(d.siteDescription),
    ogImage: img(d.ogImage)?.large,
    performances: meta(d.performances),
    gallery: meta(d.gallery),
    contact: meta(d.contact),
    shop: meta(d.shop),
  };
});

export const getHomePage = cache(async (): Promise<HomePage> => {
  const payload = await getPayloadClient();
  const d: any = await payload.findGlobal({ slug: "home-page", locale: "all" });
  const h = d.hero ?? {};
  const s = d.sections ?? {};
  const b = d.bottom ?? {};
  return {
    hero: { eyebrow: L(h.eyebrow), title: L(h.title), text: L(h.text), primaryCta: L(h.primaryCta), secondaryCta: L(h.secondaryCta) },
    sections: {
      repertoireEyebrow: L(s.repertoireEyebrow),
      repertoireTitle: L(s.repertoireTitle),
      principlesLabel: L(s.principlesLabel),
      principlesText: L(s.principlesText),
      stats: (s.stats ?? []).map((x: any) => ({ value: str(x.value), label: L(x.label) })),
    },
    bottom: {
      schoolEyebrow: L(b.schoolEyebrow),
      schoolTitle: L(b.schoolTitle),
      schoolText: L(b.schoolText),
      schoolCta: L(b.schoolCta),
      ctaTitle: L(b.ctaTitle),
      ctaText: L(b.ctaText),
      ctaPrimary: L(b.ctaPrimary),
      ctaSecondary: L(b.ctaSecondary),
    },
    seo: seoOf(d.seo),
  };
});

export const getAboutPage = cache(async (): Promise<AboutPage> => {
  const payload = await getPayloadClient();
  const d: any = await payload.findGlobal({ slug: "about-page", locale: "all" });
  return {
    intro: L(d.intro),
    history: paragraphs(d.history),
    milestones: (d.milestones ?? []).map((m: any) => ({ year: str(m.year), text: L(m.text) })),
    mission: L(d.mission),
    tours: (d.tours ?? []).map((t: any) => L(t.text)),
    awards: (d.awards ?? []).map((t: any) => L(t.text)),
    seo: seoOf(d.seo),
  };
});

export const getSchoolPage = cache(async (): Promise<SchoolPage> => {
  const payload = await getPayloadClient();
  const d: any = await payload.findGlobal({ slug: "school-page", locale: "all" });
  return { intro: L(d.intro), applicationsOpen: Boolean(d.applicationsOpen), applicationsNote: optL(d.applicationsNote), seo: seoOf(d.seo) };
});

/** { title, description, intro } → { meta: { title, description }, intro } as used by page components. */
export function pageTexts(m: PageMeta) {
  return { meta: { title: m.title, description: m.description }, intro: m.intro };
}

/** Shop items for client components (cart, checkout), resolved for one locale. */
export async function getShopItems(locale: import("@/i18n/config").Locale) {
  const [{ toShopItem }, products, settings] = await Promise.all([import("./shop/catalog"), getProducts(), getSiteSettings()]);
  return products.map((p) => toShopItem(p, locale, settings.shop.maxQuantityPerItem));
}

/** Series key → series photo, for event cards without their own photo. */
export async function getSeriesImages() {
  const page = await getEventsPage();
  return Object.fromEntries(page.series.filter((s) => s.image).map((s) => [s.key, s.image!])) as Partial<Record<EventsPage["series"][number]["key"], Img>>;
}
