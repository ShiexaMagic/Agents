import { NextResponse } from "next/server";
import { applyBogStatus, getOrderByReference } from "@/lib/orders";
import { verifyBogSignature } from "@/lib/payments/bog-signature";
import { revalidateSite } from "@/payload/shared";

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

  if (!(await getOrderByReference(reference))) {
    console.warn("[bog-callback] unknown order", reference);
    return NextResponse.json({ ok: true }); // acknowledge so the bank stops retrying
  }
  try {
    const updated = await applyBogStatus(reference, statusKey, "callback", data.id);
    console.log(`[bog-callback] ${reference}: ${statusKey} → ${updated?.paymentStatus}`);
    await revalidateSite();
  } catch (err) {
    console.warn("[bog-callback]", reference, err);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
