import "server-only";
import { randomBytes } from "node:crypto";
import type { Order } from "@/payload-types";
import { getPayloadClient } from "./cms";
import { decrementStock } from "./shop/stock";

/**
 * ORDERS — stored in the Payload "orders" collection (Postgres). Staff see and process them in
 * the admin (Shop → Orders). Created only by the checkout API through the Local API.
 */
export type { Order };

export function newOrderReference(date = new Date()) {
  const ymd = date.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = randomBytes(4).toString("hex").toUpperCase().slice(0, 6);
  return `HRK-${ymd}-${rand}`;
}

export async function getOrderByReference(reference: string): Promise<Order | null> {
  const payload = await getPayloadClient();
  const res = await payload.find({ collection: "orders", where: { reference: { equals: reference } }, limit: 1, depth: 0 });
  return res.docs[0] ?? null;
}

/**
 * Takes the ordered items out of stock exactly once per order (guarded by the `stockDecremented`
 * flag, so a bank callback and a receipt check running at the same time cannot double-count).
 */
export async function takeStockOnce(order: Order) {
  const payload = await getPayloadClient();
  const claimed = await payload.update({
    collection: "orders",
    where: { and: [{ id: { equals: order.id } }, { stockDecremented: { not_equals: true } }] },
    data: { stockDecremented: true },
    depth: 0,
  });
  if (claimed.docs.length !== 1) return false;
  await decrementStock(payload, order.items ?? []);
  return true;
}

type BogKey = string;

/** BOG order_status.key → our payment & order status. Unknown/in-progress values keep the order pending. */
export function mapBogStatus(key: BogKey): { paymentStatus: Order["paymentStatus"]; status?: Order["status"] } {
  switch (key) {
    case "completed":
      return { paymentStatus: "paid", status: "paid" };
    case "rejected":
      return { paymentStatus: "failed", status: "cancelled" };
    case "refunded":
    case "refunded_partially":
      return { paymentStatus: "refunded" };
    default:
      // "created", "processing", "blocked" (pre-authorised) …
      return { paymentStatus: "pending" };
  }
}

/**
 * Applies a status reported by the bank (callback or receipt check). Idempotent: repeating the same
 * status is a no-op, and a final state (paid/refunded) is never downgraded by a late message.
 */
export async function applyBogStatus(reference: string, key: BogKey, source: "callback" | "receipt", bogOrderId?: string) {
  const order = await getOrderByReference(reference);
  if (!order || order.paymentMethod !== "card_bog") return null;
  if (bogOrderId && order.bog?.orderId && order.bog.orderId !== bogOrderId) throw new Error("BOG order id mismatch");

  const next = mapBogStatus(key);
  const current = order.paymentStatus;
  const unchanged = order.bog?.status === key;
  const final = current === "refunded" || (current === "paid" && next.paymentStatus !== "refunded");
  if (unchanged || final) return order;

  const payload = await getPayloadClient();
  const history = Array.isArray(order.bog?.history) ? order.bog.history : [];
  const updated = await payload.update({
    collection: "orders",
    id: order.id,
    data: {
      paymentStatus: next.paymentStatus,
      ...(next.status && order.status === "new" ? { status: next.status } : {}),
      bog: { ...order.bog, status: key, history: [...history, { at: new Date().toISOString(), status: key, source }] },
    },
    depth: 0,
  });
  if (next.paymentStatus === "paid") await takeStockOnce(updated);
  return updated;
}
