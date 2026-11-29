import { NextResponse } from "next/server";
import { hasLocale } from "@/i18n/config";
import { getPayloadClient } from "@/lib/cms";
import { sendNotification } from "@/lib/notify";
import { newOrderReference, takeStockOnce } from "@/lib/orders";
import { availablePaymentMethods, startPayment } from "@/lib/payments";
import { revalidateSite } from "@/payload/shared";
import { normalizeCheckout, validateCheckout, type DeliveryMethod, type PaymentMethod } from "@/lib/shop/checkout-validation";
import { priceOrder } from "@/lib/shop/pricing";

/**
 * POST /api/orders — places a shop order.
 * Body: { locale, customer fields…, items: [{ slug, quantity }] }
 * Prices are ALWAYS recomputed from the Products collection; client-sent prices are ignored.
 * The order is stored in Payload (admin → Shop → Orders).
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

  const priced = await priceOrder(body.items, input.delivery as DeliveryMethod, locale);
  if (!priced.ok) return NextResponse.json({ ok: false, error: priced.error.code, slug: priced.error.slug }, { status: 409 });

  const paymentMethod = input.payment as PaymentMethod;
  const payload = await getPayloadClient();
  let order;
  try {
    order = await payload.create({
      collection: "orders",
      depth: 0,
      data: {
        reference: newOrderReference(),
        status: "new",
        paymentStatus: paymentMethod === "card_bog" ? "pending" : "unpaid",
        paymentMethod,
        locale,
        customer: { name: input.name, phone: input.phone, email: input.email },
        delivery:
          input.delivery === "courier"
            ? { method: "courier", address: input.address, district: input.district || undefined }
            : { method: "pickup" },
        items: priced.order.lines.map((l) => ({
          product: l.productId,
          title: l.title,
          quantity: l.quantity,
          unitPrice: l.unitPrice,
          lineTotal: l.lineTotal,
        })),
        subtotal: priced.order.subtotal,
        deliveryFee: priced.order.deliveryFee,
        total: priced.order.total,
        customerNotes: input.notes || undefined,
        bog: paymentMethod === "card_bog" ? { history: [] } : undefined,
      },
    });
  } catch (err) {
    console.error("[orders] could not save order", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }

  let redirectUrl: string | undefined;
  try {
    const start = await startPayment(order, locale);
    if (start.type === "redirect") {
      redirectUrl = start.url;
      await payload.update({
        collection: "orders",
        id: order.id,
        data: { bog: { orderId: start.providerOrderId, status: "created", history: [{ at: new Date().toISOString(), status: "created", source: "create" }] } },
      });
    } else {
      // Offline payment: reserve the items right away (see src/lib/shop/stock.ts for the stock policy).
      await takeStockOnce(order);
      await revalidateSite();
    }
  } catch (err) {
    console.error("[orders] payment start failed", err);
    await payload.update({ collection: "orders", id: order.id, data: { paymentStatus: "failed", status: "cancelled" } });
    return NextResponse.json({ ok: false, error: "payment_unavailable", reference: order.reference }, { status: 502 });
  }

  await sendNotification(
    `ახალი შეკვეთა ${order.reference} — ${order.total} ₾`,
    {
      reference: order.reference,
      payment: paymentMethod,
      customer: `${input.name}, ${input.phone}, ${input.email}`,
      delivery: input.delivery === "courier" ? `courier: ${input.address} ${input.district}` : "pickup",
      items: priced.order.lines.map((l) => `${l.quantity} × ${l.title} (${l.unitPrice} ₾)`).join("; "),
      total: `${priced.order.total} ₾ (delivery ${priced.order.deliveryFee} ₾)`,
      notes: input.notes,
    },
    input.email,
  );

  return NextResponse.json({ ok: true, reference: order.reference, total: order.total, redirectUrl });
}
