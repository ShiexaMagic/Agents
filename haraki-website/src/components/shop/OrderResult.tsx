import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Section";
import { shopSettings } from "@/content/shop";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getOrderStore, type Order } from "@/lib/orders";
import { applyPaymentStatus, confirmCardPayment } from "@/lib/payments";
import { formatGel } from "@/lib/shop/catalog";
import { ClearCart } from "./ClearCart";
import { OrderSummary } from "./OrderSummary";

/** Loads an order by reference and, for card payments, double-checks the status with the bank. */
async function loadOrder(reference: string | undefined): Promise<Order | null> {
  if (!reference || !/^HRK-\d{6}-[0-9A-F]{6}$/.test(reference)) return null;
  const store = getOrderStore();
  let order = await store.get(reference);
  if (order && order.paymentMethod === "card_bog" && order.status === "pending_payment") {
    const status = await confirmCardPayment(order);
    if (status) order = (await store.update(reference, (o) => applyPaymentStatus(o, status, "receipt"))) ?? order;
  }
  return order;
}

export async function OrderResult({ locale, reference }: { locale: Locale; reference?: string }) {
  const dict = getDictionary(locale);
  const s = dict.shop;
  const order = await loadOrder(reference);

  if (!order) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-4xl font-black">{s.orderNotFound}</h1>
        <ButtonLink href={`/${locale}/shop`} variant="outline" className="mt-8">
          {s.continueShopping}
        </ButtonLink>
      </Container>
    );
  }

  const accepted = order.status === "new" || order.status === "paid";
  const failed = order.status === "payment_failed" || order.status === "cancelled";
  const title = order.status === "paid" ? s.paidTitle : order.status === "pending_payment" ? s.pendingTitle : failed ? s.failedTitle : s.orderReceived;

  return (
    <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_22rem]">
      {accepted && <ClearCart />}
      <div>
        <p className="eyebrow">{s.title}</p>
        <h1 className="ink-underline mt-3 text-4xl font-black sm:text-5xl">{title}</h1>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="border border-line p-4">
            <dt className="eyebrow">{s.orderRef}</dt>
            <dd className="mt-1 font-mono text-xl font-bold">{order.reference}</dd>
          </div>
          <div className="border border-line p-4">
            <dt className="eyebrow">{s.orderStatus}</dt>
            <dd className="mt-1 text-xl font-bold">{s.statuses[order.status]}</dd>
          </div>
        </dl>

        <div className="mt-8 space-y-4 text-lg">
          {order.status === "paid" && <p>{s.paidText}</p>}
          {order.status === "pending_payment" && (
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
          {accepted && <p>{order.delivery.method === "pickup" ? `${s.successPickup} ${shopSettings.pickupInfo[locale]}` : s.successCourier}</p>}
          {order.status === "new" && order.paymentMethod === "bank_transfer" && (
            <div className="border-2 border-fg p-5">
              <p>{s.bankInstructions.replace("{total}", formatGel(order.total))}</p>
              <dl className="mt-4 grid gap-2 text-base sm:grid-cols-[auto_1fr] sm:gap-x-6">
                <dt className="text-muted">{s.recipient}</dt>
                <dd className="font-semibold">{shopSettings.bankTransfer.recipient}</dd>
                <dt className="text-muted">{s.bank}</dt>
                <dd className="font-semibold">{shopSettings.bankTransfer.bank[locale]}</dd>
                <dt className="text-muted">{s.iban}</dt>
                <dd className="font-mono font-semibold break-all">{shopSettings.bankTransfer.iban}</dd>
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
          lines={order.lines.map((l) => ({ slug: l.slug, title: l.title, quantity: l.quantity, lineTotal: l.lineTotal }))}
          subtotal={order.subtotal}
          delivery={order.deliveryFee}
          total={order.total}
          dict={dict}
        />
      </div>
    </Container>
  );
}
