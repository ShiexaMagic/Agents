import type { Payload, PayloadRequest } from "payload";

type Line = { product?: number | string | { id: number | string } | null; quantity?: number | null };
const idOf = (p: Line["product"]) => (p && typeof p === "object" ? p.id : p);

/**
 * Stock policy (documented in the README):
 * - offline payments (cash / bank transfer): stock is reserved when the order is placed;
 * - card payments: stock is taken when the bank confirms the payment;
 * - cancelling an order in the admin puts the items back.
 */
export async function decrementStock(payload: Payload, lines: Line[], req?: Partial<PayloadRequest>) {
  for (const line of lines) {
    const id = idOf(line.product);
    if (!id || !line.quantity) continue;
    const product = await payload.findByID({ collection: "products", id, depth: 0, req });
    await payload.update({
      collection: "products",
      id,
      data: { stock: Math.max(0, (product.stock ?? 0) - line.quantity) },
      req,
    });
  }
}

export async function restoreStock(payload: Payload, lines: Line[], req?: Partial<PayloadRequest>) {
  for (const line of lines) {
    const id = idOf(line.product);
    if (!id || !line.quantity) continue;
    const product = await payload.findByID({ collection: "products", id, depth: 0, req }).catch(() => null);
    if (!product) continue;
    await payload.update({ collection: "products", id, data: { stock: (product.stock ?? 0) + line.quantity }, req });
  }
}
