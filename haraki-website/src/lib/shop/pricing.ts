import "server-only";
import type { Locale } from "@/i18n/config";
import { getPayloadClient, getSiteSettings, L } from "@/lib/cms";
import type { DeliveryMethod } from "./checkout-validation";

export type OrderLine = { productId: number; slug: string; title: string; unitPrice: number; quantity: number; lineTotal: number };
export type PricedOrder = { lines: OrderLine[]; subtotal: number; deliveryFee: number; total: number; currency: "GEL" };
export type PricingError = { code: "empty" | "unknown_product" | "out_of_stock" | "bad_quantity"; slug?: string };

/** Money is handled in tetri (1/100 GEL) internally to avoid float errors. */
const toTetri = (gel: number) => Math.round(gel * 100);
const toGel = (tetri: number) => tetri / 100;

export function deliveryFeeFor(method: DeliveryMethod, subtotalGel: number, shop: { courierFee: number; freeCourierFrom: number }) {
  if (method !== "courier") return 0;
  if (shop.freeCourierFrom > 0 && subtotalGel >= shop.freeCourierFrom) return 0;
  return shop.courierFee;
}

/**
 * Computes the order from SERVER-SIDE product data (Payload "Products" collection) only.
 * Anything price-related sent by the browser is ignored on purpose.
 */
export async function priceOrder(
  rawItems: unknown,
  delivery: DeliveryMethod,
  locale: Locale,
): Promise<{ ok: true; order: PricedOrder } | { ok: false; error: PricingError }> {
  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 50) return { ok: false, error: { code: "empty" } };

  const merged = new Map<string, number>();
  for (const item of rawItems) {
    const slug = typeof item?.slug === "string" ? item.slug : "";
    const qty = Number(item?.quantity);
    if (!slug || !Number.isInteger(qty) || qty < 1) return { ok: false, error: { code: "bad_quantity", slug } };
    merged.set(slug, (merged.get(slug) ?? 0) + qty);
  }

  const [payload, settings] = await Promise.all([getPayloadClient(), getSiteSettings()]);
  const found = await payload.find({
    collection: "products",
    locale: "all",
    depth: 0,
    limit: 100,
    where: { and: [{ slug: { in: [...merged.keys()] } }, { active: { equals: true } }] },
  });
  const bySlug = new Map(found.docs.map((d) => [d.slug as string, d]));

  const lines: OrderLine[] = [];
  let subtotal = 0;
  for (const [slug, quantity] of merged) {
    const product = bySlug.get(slug);
    if (!product) return { ok: false, error: { code: "unknown_product", slug } };
    const stock = Number(product.stock ?? 0);
    if (stock <= 0 || quantity > stock) return { ok: false, error: { code: "out_of_stock", slug } };
    if (quantity > settings.shop.maxQuantityPerItem) return { ok: false, error: { code: "bad_quantity", slug } };
    const price = Number(product.price);
    const lineTotal = toTetri(price) * quantity;
    subtotal += lineTotal;
    lines.push({ productId: product.id, slug, title: L(product.title)[locale], unitPrice: price, quantity, lineTotal: toGel(lineTotal) });
  }

  const deliveryFee = toTetri(deliveryFeeFor(delivery, toGel(subtotal), settings.shop));
  return {
    ok: true,
    order: { lines, subtotal: toGel(subtotal), deliveryFee: toGel(deliveryFee), total: toGel(subtotal + deliveryFee), currency: "GEL" },
  };
}
