/**
 * SHOP PRODUCTS — books (plays, publications) and posters.
 * --------------------------------------------------------
 * PLACEHOLDER data — the theatre will provide the real products, prices and photos.
 * - `price` is in GEL and is the only price the server trusts when an order is placed.
 * - `stock`: number of units available (0 = sold out). Update it manually after sales,
 *   or connect an inventory system later (see README → Shop).
 * - Images: put files in /public/images/shop/ (any of .jpg/.webp/.png) and update `images`.
 */
import type { Localized, Product } from "./types";

const img = (file: string, alt: Localized, width = 800, height = 1000) => ({
  src: `/images/shop/${file}`,
  alt,
  width,
  height,
});

export const products: Product[] = [
  // ---- Books (PLACEHOLDERS) ----
  {
    slug: "sample-book-1",
    category: "books",
    title: { ka: "სანიმუშო წიგნი 1", en: "Sample book 1" },
    creator: { ka: "ავტორი (დროებითი)", en: "Author (placeholder)" },
    description: {
      ka: ["სანიმუშო აღწერა: აქ განთავსდება ინფორმაცია წიგნის შესახებ — პიესა, გამოცემა ან ფოტოალბომი."],
      en: ["Placeholder description: information about the book — a play text, publication or photo book — goes here."],
    },
    format: { ka: "რბილი ყდა (დროებითი)", en: "Paperback (placeholder)" },
    price: 25,
    stock: 18,
    images: [
      img("book-1.svg", { ka: "წიგნის ყდა — დროებითი სურათი", en: "Book cover — placeholder image" }),
      img("book-1-inside.svg", { ka: "წიგნის გვერდები — დროებითი სურათი", en: "Inside pages — placeholder image" }),
    ],
  },
  {
    slug: "sample-book-2",
    category: "books",
    title: { ka: "სანიმუშო წიგნი 2", en: "Sample book 2" },
    creator: { ka: "ავტორი (დროებითი)", en: "Author (placeholder)" },
    description: {
      ka: ["სანიმუშო აღწერა: აქ განთავსდება ინფორმაცია წიგნის შესახებ — პიესა, გამოცემა ან ფოტოალბომი."],
      en: ["Placeholder description: information about the book — a play text, publication or photo book — goes here."],
    },
    format: { ka: "მაგარი ყდა (დროებითი)", en: "Hardcover (placeholder)" },
    price: 65,
    stock: 3,
    images: [
      img("book-2.svg", { ka: "წიგნის ყდა — დროებითი სურათი", en: "Book cover — placeholder image" }),
    ],
  },
  {
    slug: "sample-book-3",
    category: "books",
    title: { ka: "სანიმუშო წიგნი 3", en: "Sample book 3" },
    creator: { ka: "ავტორი (დროებითი)", en: "Author (placeholder)" },
    description: {
      ka: ["სანიმუშო აღწერა: აქ განთავსდება ინფორმაცია წიგნის შესახებ — პიესა, გამოცემა ან ფოტოალბომი."],
      en: ["Placeholder description: information about the book — a play text, publication or photo book — goes here."],
    },
    format: { ka: "რბილი ყდა (დროებითი)", en: "Paperback (placeholder)" },
    price: 30,
    stock: 0,
    images: [
      img("book-3.svg", { ka: "წიგნის ყდა — დროებითი სურათი", en: "Book cover — placeholder image" }),
    ],
  },
  // ---- Posters (PLACEHOLDERS) ----
  {
    slug: "sample-poster-1",
    category: "posters",
    title: { ka: "სანიმუშო აფიშა 1", en: "Sample poster 1" },
    creator: { ka: "დიზაინერი (დროებითი)", en: "Designer (placeholder)" },
    description: {
      ka: ["სანიმუშო აღწერა: სპექტაკლის აფიშა, დაბეჭდილი შეზღუდული ტირაჟით."],
      en: ["Placeholder description: a production poster printed in a limited run."],
    },
    format: { ka: "A2 (420 × 594 მმ) — დროებითი", en: "A2 (420 × 594 mm) — placeholder" },
    price: 35,
    stock: 12,
    images: [img("poster-1.svg", { ka: "აფიშა — დროებითი სურათი", en: "Poster — placeholder image" })],
  },
  {
    slug: "sample-poster-2",
    category: "posters",
    title: { ka: "სანიმუშო აფიშა 2", en: "Sample poster 2" },
    creator: { ka: "დიზაინერი (დროებითი)", en: "Designer (placeholder)" },
    description: {
      ka: ["სანიმუშო აღწერა: სპექტაკლის აფიშა, დაბეჭდილი შეზღუდული ტირაჟით."],
      en: ["Placeholder description: a production poster printed in a limited run."],
    },
    format: { ka: "A2 (420 × 594 მმ) — დროებითი", en: "A2 (420 × 594 mm) — placeholder" },
    price: 30,
    stock: 2,
    images: [img("poster-2.svg", { ka: "აფიშა — დროებითი სურათი", en: "Poster — placeholder image" })],
  },
  {
    slug: "sample-poster-3",
    category: "posters",
    title: { ka: "სანიმუშო აფიშა 3", en: "Sample poster 3" },
    creator: { ka: "დიზაინერი (დროებითი)", en: "Designer (placeholder)" },
    description: {
      ka: ["სანიმუშო აღწერა: სპექტაკლის აფიშა, დაბეჭდილი შეზღუდული ტირაჟით."],
      en: ["Placeholder description: a production poster printed in a limited run."],
    },
    format: { ka: "A2 (420 × 594 მმ) — დროებითი", en: "A2 (420 × 594 mm) — placeholder" },
    price: 45,
    stock: 20,
    images: [img("poster-3.svg", { ka: "აფიშა — დროებითი სურათი", en: "Poster — placeholder image" })],
  },
  {
    slug: "sample-poster-4",
    category: "posters",
    title: { ka: "სანიმუშო აფიშა 4", en: "Sample poster 4" },
    creator: { ka: "დიზაინერი (დროებითი)", en: "Designer (placeholder)" },
    description: {
      ka: ["სანიმუშო აღწერა: სპექტაკლის აფიშა, დაბეჭდილი შეზღუდული ტირაჟით."],
      en: ["Placeholder description: a production poster printed in a limited run."],
    },
    format: { ka: "A2 (420 × 594 მმ) — დროებითი", en: "A2 (420 × 594 mm) — placeholder" },
    price: 40,
    stock: 9,
    images: [img("poster-4.svg", { ka: "აფიშა — დროებითი სურათი", en: "Poster — placeholder image" })],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
