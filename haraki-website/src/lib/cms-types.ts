import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import type { Locale } from "@/i18n/config";

/** A value that exists once per language (already resolved with Georgian fallback). */
export type Localized<T = string> = Record<Locale, T>;

export type Img = {
  /** Card-sized URL (good for grids). */
  src: string;
  /** Large URL for hero images / lightbox. */
  large: string;
  alt: Localized;
  width: number;
  height: number;
};

export type Performance = {
  id: number;
  slug: string;
  title: Localized;
  status: "repertoire" | "archive" | "hidden";
  summary?: Localized;
  description?: Localized<SerializedEditorState | null>;
  textBy?: Localized;
  director?: Localized;
  durationMinutes?: number;
  intermissions?: number;
  ageRating?: string;
  priceLabel?: Localized;
  /** ISO date of the premiere */
  premiere?: string;
  premiereYearOnly?: boolean;
  ticketUrl?: string;
  soldOut?: boolean;
  showDates: { date: string; ticketUrl?: string }[];
  notes: Localized[];
  credits: { role: Localized; name: Localized }[];
  image: Img;
  gallery: Img[];
};

export type Course = {
  id: number;
  slug: string;
  name: Localized;
  ageGroup: Localized;
  schedule: Localized;
  teacher?: Localized;
  priceMonthly?: number;
  description: Localized;
  image?: Img;
  enrollmentOpen: boolean;
};

export type TeamGroup = "founders" | "ensemble" | "guest-directors" | "teachers";
export type TeamMember = { id: number; name: Localized; role: Localized; group: TeamGroup; bio?: Localized; photo?: Img };

export type ProductCategory = "books" | "posters";
export type Product = {
  id: number;
  slug: string;
  category: ProductCategory;
  title: Localized;
  creator: Localized;
  description: Localized<string[]>;
  format: Localized;
  price: number;
  stock: number;
  images: Img[];
};

export type GalleryPhoto = { id: number; image: Img; caption: Localized };
export type GalleryVideo = { id: number; youtubeId: string; title: Localized; poster?: string };
export type VenueEvent = { id: number; title: Localized; text?: Localized };

export type SiteSettings = {
  address: Localized;
  phone: string;
  phoneHref: string;
  email: string;
  notificationEmail: string;
  boxOffice: { days: Localized; hours: Localized }[];
  boxOfficeNote?: Localized;
  social: { network: "facebook" | "instagram" | "youtube" | "tiktok"; url: string; label: string }[];
  map: { lat: number; lng: number; zoom: number };
  ticketsUrl: string;
  showNotice: boolean;
  noticeText?: Localized;
  shop: {
    courierFee: number;
    freeCourierFrom: number;
    maxQuantityPerItem: number;
    pickupInfo: Localized;
    courierInfo: Localized;
    bank: { recipient: string; bankName: Localized; iban: string };
  };
};

export type PageMeta = { title: Localized; description: Localized; intro: Localized };

export type Seo = {
  siteName: Localized;
  tagline: Localized;
  siteDescription: Localized;
  ogImage?: string;
  performances: PageMeta;
  gallery: PageMeta;
  contact: PageMeta;
  shop: PageMeta;
};

export type HomePage = {
  hero: { eyebrow: Localized; title: Localized; text: Localized; primaryCta: Localized; secondaryCta: Localized };
  sections: { repertoireEyebrow: Localized; repertoireTitle: Localized; principlesLabel: Localized; principlesText: Localized; stats: { value: string; label: Localized }[] };
  bottom: {
    schoolEyebrow: Localized;
    schoolTitle: Localized;
    schoolText: Localized;
    schoolCta: Localized;
    ctaTitle: Localized;
    ctaText: Localized;
    ctaPrimary: Localized;
    ctaSecondary: Localized;
  };
  seo: { title: Localized; description: Localized };
};

export type AboutPage = {
  intro: Localized;
  history: Localized<string[]>;
  milestones: { year: string; text: Localized }[];
  mission: Localized;
  seo: { title: Localized; description: Localized };
};

export type SchoolPage = { intro: Localized; seo: { title: Localized; description: Localized } };
