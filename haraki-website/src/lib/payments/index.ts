import "server-only";
import type { Locale } from "@/i18n/config";
import type { Order } from "@/lib/orders";
import type { PaymentMethod } from "@/lib/shop/checkout-validation";
import { siteUrl } from "@/lib/site-url";
import { createBogOrder, getBogReceipt, isBogConfigured } from "./bog";

/**
 * PAYMENTS ABSTRACTION
 * --------------------
 * - "cash":          pay on pickup / to the courier (offline)
 * - "bank_transfer": customer transfers to the theatre's account (offline; details in the admin → Site settings → Shop)
 * - "card_bog":      online card payment via Bank of Georgia (only offered when BOG env vars are set)
 *
 * To add another gateway (e.g. TBC Pay), implement start/confirm for it here and add a method id.
 */

export function availablePaymentMethods(): PaymentMethod[] {
  const methods: PaymentMethod[] = ["cash", "bank_transfer"];
  if (isBogConfigured()) methods.push("card_bog");
  return methods;
}

export type PaymentStart = { type: "offline" } | { type: "redirect"; url: string; providerOrderId: string };

export async function startPayment(order: Order, locale: Locale): Promise<PaymentStart> {
  if (order.paymentMethod !== "card_bog") return { type: "offline" };

  const basket = (order.items ?? []).map((l) => ({
    product_id: String(typeof l.product === "object" && l.product ? l.product.id : (l.product ?? "item")),
    description: l.title ?? "",
    quantity: l.quantity ?? 1,
    unit_price: l.unitPrice ?? 0,
  }));
  if ((order.deliveryFee ?? 0) > 0) {
    basket.push({ product_id: "delivery", description: locale === "ka" ? "მიწოდება" : "Delivery", quantity: 1, unit_price: order.deliveryFee ?? 0 });
  }
  const ref = encodeURIComponent(order.reference);
  const { id, redirectUrl } = await createBogOrder({
    externalOrderId: order.reference,
    totalAmount: order.total ?? 0,
    basket,
    callbackUrl: `${siteUrl}/api/payments/bog/callback`,
    successUrl: `${siteUrl}/${locale}/shop/checkout/success?order=${ref}`,
    failUrl: `${siteUrl}/${locale}/shop/checkout/failed?order=${ref}`,
    locale,
  });
  return { type: "redirect", url: redirectUrl, providerOrderId: id };
}

/** Fallback confirmation used by the success page: asks the bank directly (never trust the redirect alone). */
export async function confirmCardPayment(order: Order): Promise<string | null> {
  if (order.paymentMethod !== "card_bog" || !order.bog?.orderId || !isBogConfigured()) return null;
  try {
    const receipt = await getBogReceipt(order.bog.orderId);
    if (!receipt) return null;
    if (receipt.externalOrderId && receipt.externalOrderId !== order.reference) return null;
    return receipt.statusKey;
  } catch (err) {
    console.error("[payments] BOG receipt check failed", err);
    return null;
  }
}
