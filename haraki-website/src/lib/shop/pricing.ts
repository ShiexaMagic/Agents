import "server-only";
import { getProduct } from "@/content/products";
import { shopSettings } from "@/content/shop";
import type { Locale } from "@/i18n/config";
import type { DeliveryMethod } from "./checkout-validation";

export type OrderLine = { slug: string; title: string; unitPrice: number; quantity: number; lineTotal: number };
export type PricedOrder = { lines: OrderLine[]; subtotal: number; deliveryFee: number; total: number; currency: "GEL" };
export type PricingError = { code: "empty" | "unknown_product" | "out_of_stock" | "bad_quantity"; slug?: string };

/** Money is handled in tetri (1/100 GEL) internally to avoid float errors. */
const toTetri = (gel: number) => Math.round(gel * 100);
const toGel = (tetri: number) => tetri / 100;

export function deliveryFeeFor(method: DeliveryMethod, subtotalGel: number) {
  if (method !== "courier") return 0;
  if (shopSettings.freeCourierFrom > 0 && subtotalGel >= shopSettings.freeCourierFrom) return 0;
  return shopSettings.courierFee;
}

/**
 * Computes the order from SERVER-SIDE product data only.
 * Anything price-related sent by the browser is ignored on purpose.
 */
export function priceOrder(
  rawItems: unknown,
  delivery: DeliveryMethod,
  locale: Locale,
): { ok: true; order: PricedOrder } | { ok: false; error: PricingError } {
  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 50) return { ok: false, error: { code: "empty" } };

  const merged = new Map<string, number>();
  for (const item of rawItems) {
    const slug = typeof item?.slug === "string" ? item.slug : "";
    const qty = Number(item?.quantity);
    if (!Number.isInteger(qty) || qty < 1) return { ok: false, error: { code: "bad_quantity", slug } };
    merged.set(slug, (merged.get(slug) ?? 0) + qty);
  }

  const lines: OrderLine[] = [];
  let subtotal = 0;
  for (const [slug, quantity] of merged) {
    const product = getProduct(slug);
    if (!product) return { ok: false, error: { code: "unknown_product", slug } };
    if (product.stock <= 0 || quantity > product.stock) return { ok: false, error: { code: "out_of_stock", slug } };
    if (quantity > shopSettings.maxQuantityPerItem) return { ok: false, error: { code: "bad_quantity", slug } };
    const lineTotal = toTetri(product.price) * quantity;
    subtotal += lineTotal;
    lines.push({ slug, title: product.title[locale], unitPrice: product.price, quantity, lineTotal: toGel(lineTotal) });
  }

  const deliveryFee = toTetri(deliveryFeeFor(delivery, toGel(subtotal)));
  return {
    ok: true,
    order: { lines, subtotal: toGel(subtotal), deliveryFee: toGel(deliveryFee), total: toGel(subtotal + deliveryFee), currency: "GEL" },
  };
}
