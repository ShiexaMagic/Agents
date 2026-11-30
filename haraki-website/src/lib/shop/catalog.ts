import type { Locale } from "@/i18n/config";
import type { Product } from "@/lib/cms-types";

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

export function toShopItem(p: Product, locale: Locale, maxPerItem = 10): ShopItem {
  const first = p.images[0];
  return {
    slug: p.slug,
    category: p.category,
    title: p.title[locale],
    creator: p.creator[locale],
    format: p.format[locale],
    price: p.price,
    stock: p.stock,
    maxQuantity: Math.max(0, Math.min(p.stock, maxPerItem)),
    image: { src: first?.src ?? "/images/placeholder.svg", alt: first?.alt[locale] || p.title[locale] },
  };
}

export function formatGel(amount: number) {
  return `${Number.isInteger(amount) ? amount : amount.toFixed(2)} ₾`;
}
