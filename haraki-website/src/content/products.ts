/**
 * SHOP PRODUCTS — books (plays, publications) and posters.
 * --------------------------------------------------------
 * PLACEHOLDER data — replace with the real products.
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
  // ---- Books ----
  {
    slug: "medea-play-text",
    category: "books",
    title: { ka: "მედეა — სასცენო ვერსია", en: "Medea — Stage Version" },
    creator: { ka: "ევრიპიდე / ადაპტაცია: ნინო ბერიძე", en: "Euripides / adapted by Nino Beridze" },
    description: {
      ka: [
        "სანიმუშო ტექსტი: სპექტაკლ „მედეას“ სრული სასცენო ტექსტი რეჟისორის კომენტარებით და რეპეტიციების ფოტოებით.",
        "ორენოვანი გამოცემა (ქართული / ინგლისური).",
      ],
      en: [
        "Placeholder text: the full stage text of our production of “Medea”, with director's notes and rehearsal photos.",
        "Bilingual edition (Georgian / English).",
      ],
    },
    format: { ka: "რბილი ყდა, 168 გვერდი, 14 × 21 სმ", en: "Paperback, 168 pages, 14 × 21 cm" },
    price: 25,
    stock: 18,
    images: [
      img("book-medea.svg", { ka: "წიგნის ყდა: მედეა (დროებითი სურათი)", en: "Book cover: Medea (placeholder image)" }),
      img("book-medea-2.svg", { ka: "წიგნის გვერდები (დროებითი სურათი)", en: "Inside pages (placeholder image)" }),
    ],
  },
  {
    slug: "haraki-first-seasons",
    category: "books",
    title: { ka: "ჰარაკი: პირველი სეზონები", en: "Haraki: The First Seasons" },
    creator: { ka: "შემდგენელი: თამარ ლომიძე", en: "Edited by Tamar Lomidze" },
    description: {
      ka: ["სანიმუშო ტექსტი: ფოტოალბომი და მოგონებები თეატრის პირველი სეზონების შესახებ — სპექტაკლები, მსახიობები, კულისები."],
      en: ["Placeholder text: a photo book and memoir of the theatre's first seasons — productions, actors and backstage moments."],
    },
    format: { ka: "მაგარი ყდა, 240 გვერდი, 24 × 30 სმ", en: "Hardcover, 240 pages, 24 × 30 cm" },
    price: 65,
    stock: 3,
    images: [img("book-first-seasons.svg", { ka: "წიგნის ყდა: ჰარაკი — პირველი სეზონები (დროებითი სურათი)", en: "Book cover: Haraki — The First Seasons (placeholder image)" })],
  },
  {
    slug: "new-georgian-plays",
    category: "books",
    title: { ka: "ახალი ქართული პიესები", en: "New Georgian Plays" },
    creator: { ka: "ანთოლოგია", en: "Anthology" },
    description: {
      ka: ["სანიმუშო ტექსტი: ახალგაზრდა ქართველი დრამატურგების ხუთი პიესა, რომლებიც ჰარაკის სცენაზე დაიდგა."],
      en: ["Placeholder text: five plays by young Georgian playwrights, all staged at Haraki."],
    },
    format: { ka: "რბილი ყდა, 312 გვერდი, 14 × 21 სმ", en: "Paperback, 312 pages, 14 × 21 cm" },
    price: 30,
    stock: 0,
    images: [img("book-new-plays.svg", { ka: "წიგნის ყდა: ახალი ქართული პიესები (დროებითი სურათი)", en: "Book cover: New Georgian Plays (placeholder image)" })],
  },
  // ---- Posters ----
  {
    slug: "poster-medea",
    category: "posters",
    title: { ka: "აფიშა „მედეა“", en: "“Medea” poster" },
    creator: { ka: "დიზაინერი: ლევან ჯაფარიძე", en: "Designed by Levan Japaridze" },
    description: {
      ka: ["სანიმუშო ტექსტი: სპექტაკლის ოფიციალური აფიშა, დაბეჭდილი შეზღუდული ტირაჟით."],
      en: ["Placeholder text: the official production poster, printed in a limited run."],
    },
    format: { ka: "A2 (420 × 594 მმ), მქრქალი ქაღალდი 200 გ/მ²", en: "A2 (420 × 594 mm), matte paper 200 g/m²" },
    price: 35,
    stock: 12,
    images: [img("poster-medea.svg", { ka: "აფიშა: მედეა (დროებითი სურათი)", en: "Poster: Medea (placeholder image)" })],
  },
  {
    slug: "poster-the-seagull",
    category: "posters",
    title: { ka: "აფიშა „თოლია“", en: "“The Seagull” poster" },
    creator: { ka: "დიზაინერი: ეკა გელაშვილი", en: "Designed by Eka Gelashvili" },
    description: {
      ka: ["სანიმუშო ტექსტი: მინიმალისტური შავ-თეთრი აფიშა ჩეხოვის „თოლიისთვის“."],
      en: ["Placeholder text: a minimalist black-and-white poster for Chekhov's “The Seagull”."],
    },
    format: { ka: "50 × 70 სმ, ოფსეტური ბეჭდვა", en: "50 × 70 cm, offset print" },
    price: 30,
    stock: 2,
    images: [img("poster-the-seagull.svg", { ka: "აფიშა: თოლია (დროებითი სურათი)", en: "Poster: The Seagull (placeholder image)" })],
  },
  {
    slug: "poster-haraki-logo",
    category: "posters",
    title: { ka: "ჰარაკის ლოგო — ტილოს ბეჭდვა", en: "Haraki logo — art print" },
    creator: { ka: "ჰარაკი", en: "Haraki" },
    description: {
      ka: ["სანიმუშო ტექსტი: თეატრის ფუნჯით დახატული ლოგო მაღალი ხარისხის ბეჭდვით."],
      en: ["Placeholder text: the theatre's brush-stroke logo as a high-quality art print."],
    },
    format: { ka: "30 × 70 სმ, ხელოვნების ქაღალდი", en: "30 × 70 cm, fine-art paper" },
    price: 45,
    stock: 20,
    images: [img("poster-logo.svg", { ka: "ჰარაკის ლოგოს აფიშა (დროებითი სურათი)", en: "Haraki logo print (placeholder image)" })],
  },
  {
    slug: "poster-season-2026",
    category: "posters",
    title: { ka: "სეზონის აფიშა 2026/27", en: "Season poster 2026/27" },
    creator: { ka: "დიზაინერი: ლევან ჯაფარიძე", en: "Designed by Levan Japaridze" },
    description: {
      ka: ["სანიმუშო ტექსტი: მიმდინარე სეზონის ყველა პრემიერა ერთ აფიშაზე."],
      en: ["Placeholder text: every premiere of the current season on a single poster."],
    },
    format: { ka: "A1 (594 × 841 მმ)", en: "A1 (594 × 841 mm)" },
    price: 40,
    stock: 9,
    images: [img("poster-season.svg", { ka: "სეზონის აფიშა (დროებითი სურათი)", en: "Season poster (placeholder image)" })],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
