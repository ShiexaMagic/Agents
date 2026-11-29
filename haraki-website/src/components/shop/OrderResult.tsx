import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Section";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/cms";
import { applyBogStatus, getOrderByReference, type Order } from "@/lib/orders";
import { confirmCardPayment } from "@/lib/payments";
import { formatGel } from "@/lib/shop/catalog";
import { ClearCart } from "./ClearCart";
import { OrderSummary } from "./OrderSummary";

/** Loads an order by reference and, for card payments, double-checks the status with the bank. */
async function loadOrder(reference: string | undefined): Promise<Order | null> {
  if (!reference || !/^HRK-\d{6}-[0-9A-F]{6}$/.test(reference)) return null;
  let order = await getOrderByReference(reference);
  if (order && order.paymentMethod === "card_bog" && order.paymentStatus === "pending") {
    const status = await confirmCardPayment(order);
    if (status) order = (await applyBogStatus(reference, status, "receipt").catch(() => null)) ?? order;
  }
  return order;
}

type View = "received" | "paid" | "pending" | "failed";

export async function OrderResult({ locale, reference }: { locale: Locale; reference?: string }) {
  const dict = getDictionary(locale);
  const s = dict.shop;
  const [order, settings] = await Promise.all([loadOrder(reference), getSiteSettings()]);
  const shopSettings = settings.shop;

  if (!order) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-4xl font-bold">{s.orderNotFound}</h1>
        <ButtonLink href={`/${locale}/shop`} variant="outline" className="mt-8">
          {s.continueShopping}
        </ButtonLink>
      </Container>
    );
  }

  const view: View =
    order.paymentStatus === "failed" || order.status === "cancelled"
      ? "failed"
      : order.paymentStatus === "paid"
        ? "paid"
        : order.paymentStatus === "pending"
          ? "pending"
          : "received";
  const statusKey = view === "failed" ? (order.status === "cancelled" && order.paymentStatus !== "failed" ? "cancelled" : "payment_failed") : view === "pending" ? "pending_payment" : view === "paid" ? "paid" : "new";
  const accepted = view === "received" || view === "paid";
  const failed = view === "failed";
  const title = view === "paid" ? s.paidTitle : view === "pending" ? s.pendingTitle : failed ? s.failedTitle : s.orderReceived;
  const lines = (order.items ?? []).map((l, i) => ({ slug: String(i), title: l.title ?? "", quantity: l.quantity ?? 0, lineTotal: l.lineTotal ?? 0 }));

  return (
    <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_22rem]">
      {accepted && <ClearCart />}
      <div>
        <p className="eyebrow">{s.title}</p>
        <h1 className="ink-underline mt-3 text-4xl font-bold sm:text-5xl">{title}</h1>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="border border-line p-4">
            <dt className="eyebrow">{s.orderRef}</dt>
            <dd className="mt-1 font-mono text-xl font-bold">{order.reference}</dd>
          </div>
          <div className="border border-line p-4">
            <dt className="eyebrow">{s.orderStatus}</dt>
            <dd className="mt-1 text-xl font-bold">{s.statuses[statusKey]}</dd>
          </div>
        </dl>

        <div className="mt-8 space-y-4 text-lg">
          {view === "paid" && <p>{s.paidText}</p>}
          {view === "pending" && (
            <>
              <p>{s.pendingText}</p>
              <ButtonLink href={`/${locale}/shop/checkout/success?order=${order.reference}`} variant="outline">
                {s.refresh}
              </ButtonLink>
            </>
          )}
          {failed && (
            <>
              <p>{s.failedText}</p>
              <ButtonLink href={`/${locale}/shop/checkout`}>{s.tryAgain}</ButtonLink>
            </>
          )}
          {accepted && <p>{order.delivery?.method === "pickup" ? `${s.successPickup} ${shopSettings.pickupInfo[locale]}` : s.successCourier}</p>}
          {view === "received" && order.paymentMethod === "bank_transfer" && (
            <div className="border-2 border-fg p-5">
              <p>{s.bankInstructions.replace("{total}", formatGel(order.total ?? 0))}</p>
              <dl className="mt-4 grid gap-2 text-base sm:grid-cols-[auto_1fr] sm:gap-x-6">
                <dt className="text-muted">{s.recipient}</dt>
                <dd className="font-semibold">{shopSettings.bank.recipient}</dd>
                <dt className="text-muted">{s.bank}</dt>
                <dd className="font-semibold">{shopSettings.bank.bankName[locale]}</dd>
                <dt className="text-muted">{s.iban}</dt>
                <dd className="font-mono font-semibold break-all">{shopSettings.bank.iban}</dd>
              </dl>
            </div>
          )}
        </div>
        {accepted && (
          <ButtonLink href={`/${locale}/shop`} variant="ghost" className="mt-8">
            {s.continueShopping}
          </ButtonLink>
        )}
      </div>
      <div>
        <OrderSummary
          lines={lines}
          subtotal={order.subtotal ?? 0}
          delivery={order.deliveryFee ?? 0}
          total={order.total ?? 0}
          dict={dict}
        />
      </div>
    </Container>
  );
}
