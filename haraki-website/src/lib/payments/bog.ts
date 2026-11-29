import "server-only";
import type { Locale } from "@/i18n/config";

/**
 * Bank of Georgia (BOG) Payments API client — online card payments.
 * Docs: https://api.bog.ge/docs/en/payments/  (iPay is deprecated; this is the current API)
 *
 * TODO(bog): request/response shapes below follow the BOG Payments API docs as provided by the
 * client brief. The docs site was not reachable from the build environment, so confirm the field
 * names (especially `_links.redirect.href`, `order_status.key` and the receipt endpoint) against
 * the live documentation and the BOG test environment before going live.
 *
 * Env vars (see .env.example): BOG_CLIENT_ID, BOG_CLIENT_SECRET, BOG_CALLBACK_PUBLIC_KEY.
 */

const TOKEN_URL = process.env.BOG_TOKEN_URL || "https://oauth2.bog.ge/auth/realms/bog/protocol/openid-connect/token";
const API_BASE = (process.env.BOG_API_BASE || "https://api.bog.ge/payments/v1").replace(/\/$/, "");

export function isBogConfigured() {
  return Boolean(process.env.BOG_CLIENT_ID && process.env.BOG_CLIENT_SECRET && process.env.BOG_CALLBACK_PUBLIC_KEY);
}

let cachedToken: { value: string; expiresAt: number } | null = null;

/** OAuth2 client_credentials token, cached in memory until shortly before it expires. */
async function getAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 30_000) return cachedToken.value;

  const basic = Buffer.from(`${process.env.BOG_CLIENT_ID}:${process.env.BOG_CLIENT_SECRET}`).toString("base64");
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`BOG auth failed: HTTP ${res.status}`);
  const json = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!json.access_token) throw new Error("BOG auth failed: no access_token");
  cachedToken = { value: json.access_token, expiresAt: Date.now() + (json.expires_in ?? 300) * 1000 };
  return cachedToken.value;
}

export type BogBasketItem = { product_id: string; description: string; quantity: number; unit_price: number };

export type BogCreateOrderInput = {
  externalOrderId: string;
  totalAmount: number;
  basket: BogBasketItem[];
  callbackUrl: string;
  successUrl: string;
  failUrl: string;
  locale: Locale;
};

export async function createBogOrder(input: BogCreateOrderInput): Promise<{ id: string; redirectUrl: string }> {
  const token = await getAccessToken();
  const res = await fetch(`${API_BASE}/ecommerce/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Accept-Language": input.locale,
    },
    body: JSON.stringify({
      callback_url: input.callbackUrl,
      external_order_id: input.externalOrderId,
      purchase_units: {
        currency: "GEL",
        total_amount: input.totalAmount,
        basket: input.basket,
      },
      redirect_urls: { success: input.successUrl, fail: input.failUrl },
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`BOG create order failed: HTTP ${res.status} ${await res.text().catch(() => "")}`);
  const json = (await res.json()) as { id?: string; _links?: { redirect?: { href?: string } } };
  const redirectUrl = json._links?.redirect?.href;
  if (!json.id || !redirectUrl) throw new Error("BOG create order: unexpected response shape");
  return { id: json.id, redirectUrl };
}

/** Server-side status check — used on the success page so we never trust the browser redirect alone. */
export async function getBogReceipt(bogOrderId: string): Promise<{ statusKey: string; externalOrderId?: string } | null> {
  const token = await getAccessToken();
  const res = await fetch(`${API_BASE}/receipt/${encodeURIComponent(bogOrderId)}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const json = (await res.json()) as { order_status?: { key?: string }; external_order_id?: string };
  return json.order_status?.key ? { statusKey: json.order_status.key, externalOrderId: json.external_order_id } : null;
}

/** BOG order_status.key → our order status. Unknown/in-progress values keep the order pending. */
export function mapBogStatus(key: string): "paid" | "payment_failed" | "refunded" | "pending_payment" {
  switch (key) {
    case "completed":
      return "paid";
    case "rejected":
      return "payment_failed";
    case "refunded":
    case "refunded_partially":
      return "refunded";
    default:
      // "created", "processing", "blocked" (pre-authorised) etc.
      return "pending_payment";
  }
}
