import { NextResponse } from "next/server";
import { getOrderStore } from "@/lib/orders";
import { applyPaymentStatus } from "@/lib/payments";
import { verifyBogSignature } from "@/lib/payments/bog-signature";

/**
 * POST /api/payments/bog/callback — Bank of Georgia payment status webhook.
 * 1. Read the RAW body (the signature covers the exact bytes).
 * 2. Verify the `Callback-Signature` header (SHA256withRSA, base64) with BOG_CALLBACK_PUBLIC_KEY.
 * 3. Only then parse JSON, find our order by external_order_id and update it idempotently.
 * TODO(bog): confirm the payload shape ({ event, body: { id, external_order_id, order_status: { key } } })
 * against https://api.bog.ge/docs/en/payments/ .
 */
export async function POST(request: Request) {
  const raw = await request.text();
  const publicKey = process.env.BOG_CALLBACK_PUBLIC_KEY || "";
  const signature = request.headers.get("callback-signature");

  if (!publicKey || !verifyBogSignature(raw, signature, publicKey)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  let payload: { event?: string; body?: { id?: string; external_order_id?: string; order_status?: { key?: string } } };
  try {
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const data = payload.body;
  const reference = data?.external_order_id;
  const statusKey = data?.order_status?.key;
  if (!reference || !statusKey) return NextResponse.json({ ok: false }, { status: 400 });

  const store = getOrderStore();
  const existing = await store.get(reference);
  if (!existing) {
    console.warn("[bog-callback] unknown order", reference);
    return NextResponse.json({ ok: true }); // acknowledge so the bank stops retrying
  }
  if (existing.payment?.providerOrderId && data.id && existing.payment.providerOrderId !== data.id) {
    console.warn("[bog-callback] provider id mismatch for", reference);
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const updated = await store.update(reference, (o) => applyPaymentStatus(o, statusKey, "callback"));
  console.log(`[bog-callback] ${reference}: ${statusKey} → ${updated?.status}`);
  return NextResponse.json({ ok: true });
}
