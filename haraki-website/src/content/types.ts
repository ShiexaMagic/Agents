import type { Locale } from "@/i18n/config";

/** A value that exists once per language. */
export type Localized<T = string> = Record<Locale, T>;

export type Image = {
  /** Path inside /public, e.g. "/images/performances/medea.svg". Replace with .jpg/.webp freely. */
  src: string;
  alt: Localized;
  width: number;
  height: number;
};

export type Performance = {
  /** URL part: /ka/performances/<slug>. Keep it latin, lowercase, dashes only. */
  slug: string;
  title: Localized;
  /** One or two sentences for cards. */
  summary: Localized;
  /** Paragraphs for the detail page. */
  description: Localized<string[]>;
  /** Show dates in ISO format with the Tbilisi offset, e.g. "2026-12-12T19:00:00+04:00". */
  dates: string[];
  stage: Localized;
  /** e.g. "12+", "16+", "0+" */
  ageRating: string;
  durationMinutes: number;
  /** Price in GEL. Use a [min, max] pair for a range, 0 for free entry. */
  price: number | [number, number];
  /** External ticketing link (e.g. tkt.ge, biletebi.ge). Leave empty to hide the button. */
  ticketUrl?: string;
  soldOut?: boolean;
  image: Image;
  credits: { role: Localized; name: Localized }[];
};

export type Course = {
  slug: string;
  name: Localized;
  ageGroup: Localized;
  schedule: Localized;
  teacher: Localized;
  /** Monthly fee in GEL. */
  priceMonthly: number;
  description: Localized;
  image: Image;
};

export type TeamMember = {
  id: string;
  name: Localized;
  role: Localized;
  bio: Localized;
  photo: Image;
};

export type GalleryPhoto = Image & { caption: Localized };

export type GalleryVideo = {
  /** The id from the YouTube URL: https://www.youtube.com/watch?v=<THIS PART> */
  youtubeId: string;
  title: Localized;
  /** Local preview image shown before the video is loaded. */
  poster: string;
};

export type ProductCategory = "books" | "posters";

export type Product = {
  /** URL part: /ka/shop/<slug>. Latin, lowercase, dashes. Also used as the product id in orders. */
  slug: string;
  category: ProductCategory;
  title: Localized;
  /** Author (books) or designer (posters). */
  creator: Localized;
  description: Localized<string[]>;
  /** Size / format, e.g. "A2 (420 × 594 mm), matte paper" or "Paperback, 168 pages". */
  format: Localized;
  /** Price in GEL (₾). This server-side value is the ONLY price used for orders. */
  price: number;
  /** Units available. 0 = out of stock. Shown as "low stock" when 3 or fewer. */
  stock: number;
  /** First image is the cover / main image. */
  images: Image[];
};
