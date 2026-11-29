import type { Dictionary } from "@/i18n/dictionaries";
import { formatGel } from "@/lib/shop/catalog";

export type SummaryLine = { slug: string; title: string; quantity: number; lineTotal: number };

export function OrderSummary({
  lines,
  subtotal,
  delivery,
  total,
  dict,
}: {
  lines: SummaryLine[];
  subtotal: number;
  /** null = not known yet */
  delivery: number | null;
  total: number;
  dict: Dictionary;
}) {
  return (
    <div className="border border-line bg-surface p-5 sm:p-6">
      <h2 className="text-xl font-bold">{dict.shop.summary}</h2>
      <ul className="mt-4 divide-y divide-line text-sm">
        {lines.map((l) => (
          <li key={l.slug} className="flex justify-between gap-4 py-2">
            <span>
              {l.quantity} × {l.title}
            </span>
            <span className="shrink-0 font-semibold">{formatGel(l.lineTotal)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">{dict.shop.subtotal}</dt>
          <dd>{formatGel(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">{dict.shop.delivery}</dt>
          <dd>{delivery === null ? dict.shop.deliveryAtCheckout : delivery === 0 ? dict.shop.deliveryFree : formatGel(delivery)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-lg font-bold">
          <dt>{dict.shop.total}</dt>
          <dd>{formatGel(total)}</dd>
        </div>
      </dl>
    </div>
  );
}
