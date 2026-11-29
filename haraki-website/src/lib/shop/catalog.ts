import { products } from "@/content/products";
import { shopSettings } from "@/content/shop";
import type { Product } from "@/content/types";
import type { Locale } from "@/i18n/config";

/** Small, locale-resolved product shape that is safe & cheap to pass to client components. */
export type ShopItem = {
  slug: string;
  category: Product["category"];
  title: string;
  creator: string;
  format: string;
  price: number;
  stock: number;
  maxQuantity: number;
  image: { src: string; alt: string };
};

export function toShopItem(p: Product, locale: Locale): ShopItem {
  return {
    slug: p.slug,
    category: p.category,
    title: p.title[locale],
    creator: p.creator[locale],
    format: p.format[locale],
    price: p.price,
    stock: p.stock,
    maxQuantity: Math.max(0, Math.min(p.stock, shopSettings.maxQuantityPerItem)),
    image: { src: p.images[0].src, alt: p.images[0].alt[locale] },
  };
}

export function getShopItems(locale: Locale) {
  return products.map((p) => toShopItem(p, locale));
}

export function formatGel(amount: number) {
  return `${Number.isInteger(amount) ? amount : amount.toFixed(2)} ₾`;
}
