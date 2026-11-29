import { NextResponse } from "next/server";
import { hasLocale } from "@/i18n/config";
import { sendNotification } from "@/lib/notify";
import { getOrderStore, newOrderReference, type Order } from "@/lib/orders";
import { availablePaymentMethods, startPayment } from "@/lib/payments";
import { normalizeCheckout, validateCheckout, type DeliveryMethod, type PaymentMethod } from "@/lib/shop/checkout-validation";
import { priceOrder } from "@/lib/shop/pricing";

/**
 * POST /api/orders — places a shop order.
 * Body: { locale, customer fields…, items: [{ slug, quantity }] }
 * Prices are ALWAYS recomputed from src/content/products.ts; client-sent prices are ignored.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 20_000) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
    body = JSON.parse(text);
    if (!body || typeof body !== "object") throw new Error("not an object");
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const locale = typeof body.locale === "string" && hasLocale(body.locale) ? body.locale : "ka";
  if (typeof body.website === "string" && body.website) {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 }); // honeypot
  }

  const input = normalizeCheckout(body);
  const allowed = availablePaymentMethods();
  const { ok, errors } = validateCheckout(input, allowed);
  if (!ok) return NextResponse.json({ ok: false, error: "validation", errors }, { status: 422 });

  const priced = priceOrder(body.items, input.delivery as DeliveryMethod, locale);
  if (!priced.ok) return NextResponse.json({ ok: false, error: priced.error.code, slug: priced.error.slug }, { status: 409 });

  const now = new Date().toISOString();
  const paymentMethod = input.payment as PaymentMethod;
  const order: Order = {
    ...priced.order,
    reference: newOrderReference(),
    createdAt: now,
    updatedAt: now,
    locale,
    status: paymentMethod === "card_bog" ? "pending_payment" : "new",
    paymentMethod,
    customer: { name: input.name, phone: input.phone, email: input.email },
    delivery:
      input.delivery === "courier"
        ? { method: "courier", address: input.address, district: input.district || undefined }
        : { method: "pickup" },
    notes: input.notes || undefined,
    payment: paymentMethod === "card_bog" ? { provider: "bog", history: [] } : undefined,
  };

  const store = getOrderStore();
  try {
    await store.create(order);
  } catch (err) {
    console.error("[orders] could not save order", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }

  let redirectUrl: string | undefined;
  try {
    const start = await startPayment(order, locale);
    if (start.type === "redirect") {
      redirectUrl = start.url;
      await store.update(order.reference, (o) => ({
        ...o,
        payment: {
          provider: "bog",
          providerOrderId: start.providerOrderId,
          providerStatus: "created",
          history: [{ at: new Date().toISOString(), status: "created", source: "create" }],
        },
      }));
    }
  } catch (err) {
    console.error("[orders] payment start failed", err);
    await store.update(order.reference, (o) => ({ ...o, status: "payment_failed" }));
    return NextResponse.json({ ok: false, error: "payment_unavailable", reference: order.reference }, { status: 502 });
  }

  // TODO(email): same delivery TODO as the forms — see src/lib/notify.ts
  await sendNotification(
    `New shop order ${order.reference} (${order.total} GEL, ${order.paymentMethod})`,
    {
      reference: order.reference,
      status: order.status,
      customer: `${order.customer.name}, ${order.customer.phone}, ${order.customer.email}`,
      delivery: order.delivery.method === "courier" ? `courier: ${order.delivery.address} ${order.delivery.district ?? ""}` : "pickup",
      items: order.lines.map((l) => `${l.quantity} × ${l.title} (${l.unitPrice} GEL)`).join("; "),
      total: `${order.total} GEL (delivery ${order.deliveryFee} GEL)`,
      notes: order.notes ?? "",
    },
    order.customer.email,
  ).catch((err) => console.error("[orders] notification failed", err));

  return NextResponse.json({
    ok: true,
    reference: order.reference,
    total: order.total,
    redirectUrl,
  });
}
