/**
 * Shop — products and prices from the Instagram posts. Stock (10) is a starting value: the theatre
 * must set the real stock in the admin. Images are placeholders until real photos are uploaded.
 */
import { P } from "./people";
import { loc, type Localized } from "./types";

export type SeedProduct = {
  slug: string;
  category: "books" | "posters";
  title: Localized;
  creator: Localized;
  description: Localized;
  price: number;
  stock: number;
  image: { file: string; alt: Localized };
};

const placeholderAlt = (ka: string, en: string) => loc(`${ka} — დროებითი სურათი`, `${en} — placeholder image`);

export const products: SeedProduct[] = [
  {
    slug: "de-nostalgia-magazine",
    category: "books",
    title: loc("ჟურნალი De:nostalgia", "De:nostalgia magazine"),
    creator: loc("ჰარაკი", "Haraki"),
    description: loc("ჰარაკის ჟურნალი De:nostalgia. ნომრების პრეზენტაციები თეატრში 2021 და 2023 წლებში გაიმართა.", "Haraki's De:nostalgia magazine. Issues were presented at the theatre in 2021 and 2023."),
    price: 21,
    stock: 10,
    image: { file: "shop/book-1.svg", alt: placeholderAlt("De:nostalgia", "De:nostalgia") },
  },
  {
    slug: "temo-rekhviashvili-book",
    category: "books",
    title: loc("თემო რეხვიაშვილის წიგნი", "Book by Temo Rekhviashvili"),
    creator: P.rekhviashviliTemo,
    description: loc("თემო რეხვიაშვილი — „პათეტიკური მონოლოგების“ ავტორი.", "Temo Rekhviashvili is the author of Pathetic Monologues."),
    price: 9.9,
    stock: 10,
    image: { file: "shop/book-2.svg", alt: placeholderAlt("თემო რეხვიაშვილის წიგნი", "Book by Temo Rekhviashvili") },
  },
  {
    slug: "three-sisters-play",
    category: "books",
    title: loc("„სამი და“ — პიესა", "“Three Sisters” — the play"),
    creator: P.megvinyte,
    description: loc("სპექტაკლ „სამი დის“ პიესა.", "The play text of Haraki's “Three Sisters”."),
    price: 5,
    stock: 10,
    image: { file: "shop/book-3.svg", alt: placeholderAlt("სამი და", "Three Sisters") },
  },
];
