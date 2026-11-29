import "server-only";
import type { Locale } from "@/i18n/config";
import type { Order, OrderStatus } from "@/lib/orders";
import type { PaymentMethod } from "@/lib/shop/checkout-validation";
import { siteUrl } from "@/lib/site-url";
import { createBogOrder, getBogReceipt, isBogConfigured, mapBogStatus } from "./bog";

/**
 * PAYMENTS ABSTRACTION
 * --------------------
 * - "cash":          pay on pickup / to the courier (offline)
 * - "bank_transfer": customer transfers to the theatre's account (offline, details in content/shop.ts)
 * - "card_bog":      online card payment via Bank of Georgia (only offered when BOG env vars are set)
 *
 * To add another gateway (e.g. TBC Pay), implement start/confirm for it here and add a method id.
 */

export function availablePaymentMethods(): PaymentMethod[] {
  const methods: PaymentMethod[] = ["cash", "bank_transfer"];
  if (isBogConfigured()) methods.push("card_bog");
  return methods;
}

export type PaymentStart =
  | { type: "offline" }
  | { type: "redirect"; url: string; providerOrderId: string };

export async function startPayment(order: Order, locale: Locale): Promise<PaymentStart> {
  if (order.paymentMethod !== "card_bog") return { type: "offline" };

  const basket = order.lines.map((l) => ({
    product_id: l.slug,
    description: l.title,
    quantity: l.quantity,
    unit_price: l.unitPrice,
  }));
  if (order.deliveryFee > 0) {
    basket.push({ product_id: "delivery", description: locale === "ka" ? "მიწოდება" : "Delivery", quantity: 1, unit_price: order.deliveryFee });
  }
  const ref = encodeURIComponent(order.reference);
  const { id, redirectUrl } = await createBogOrder({
    externalOrderId: order.reference,
    totalAmount: order.total,
    basket,
    callbackUrl: `${siteUrl}/api/payments/bog/callback`,
    successUrl: `${siteUrl}/${locale}/shop/checkout/success?order=${ref}`,
    failUrl: `${siteUrl}/${locale}/shop/checkout/failed?order=${ref}`,
    locale,
  });
  return { type: "redirect", url: redirectUrl, providerOrderId: id };
}

/**
 * Applies a provider status to an order. Idempotent: repeated callbacks are no-ops, and a final
 * state (paid/refunded) is never downgraded by a late "rejected"/"processing" message.
 */
export function applyPaymentStatus(order: Order, providerStatus: string, source: "callback" | "receipt"): Order | null {
  const next: OrderStatus = mapBogStatus(providerStatus);
  const current = order.status;
  if (order.payment?.providerStatus === providerStatus && current === next) return null;
  if (current === "refunded") return null;
  if (current === "paid" && next !== "refunded") return null;
  return {
    ...order,
    status: next,
    payment: {
      provider: "bog",
      providerOrderId: order.payment?.providerOrderId,
      providerStatus,
      history: [...(order.payment?.history ?? []), { at: new Date().toISOString(), status: providerStatus, source }],
    },
  };
}

/** Fallback confirmation used by the success page: asks the bank directly. */
export async function confirmCardPayment(order: Order): Promise<string | null> {
  if (order.paymentMethod !== "card_bog" || !order.payment?.providerOrderId || !isBogConfigured()) return null;
  try {
    const receipt = await getBogReceipt(order.payment.providerOrderId);
    if (!receipt) return null;
    if (receipt.externalOrderId && receipt.externalOrderId !== order.reference) return null;
    return receipt.statusKey;
  } catch (err) {
    console.error("[payments] BOG receipt check failed", err);
    return null;
  }
}
