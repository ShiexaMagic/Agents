"use client";

import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { cart, useCart } from "@/lib/shop/cart-store";
import { formatGel, type ShopItem } from "@/lib/shop/catalog";
import { ButtonLink } from "../Button";
import { OrderSummary } from "./OrderSummary";
import { QuantityStepper } from "./QuantityStepper";
import { useHydrated } from "./useHydrated";

export function useCartLines(catalog: ShopItem[]) {
  const items = useCart();
  const lines = items.flatMap((i) => {
    const product = catalog.find((p) => p.slug === i.slug);
    if (!product) return [];
    return [{ ...i, product, lineTotal: product.price * i.quantity }];
  });
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  return { lines, subtotal };
}

export function CartView({ catalog, dict, locale }: { catalog: ShopItem[]; dict: Dictionary; locale: Locale }) {
  const hydrated = useHydrated();
  const { lines, subtotal } = useCartLines(catalog);

  if (!hydrated) return <div className="h-64 animate-pulse border border-line bg-surface" aria-hidden="true" />;

  if (lines.length === 0) {
    return (
      <div className="border border-line p-10 text-center">
        <p className="text-lg">{dict.shop.emptyCart}</p>
        <ButtonLink href={`/${locale}/shop`} variant="outline" className="mt-6">
          {dict.shop.continueShopping}
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-line border-y border-line">
        {lines.map(({ slug, quantity, product, lineTotal }) => {
          const unavailable = product.maxQuantity <= 0;
          return (
            <li key={slug} className="grid grid-cols-[5rem_1fr] gap-4 py-5 sm:grid-cols-[6rem_1fr_auto]">
              <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                <Image src={product.image.src} alt="" fill sizes="96px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <h2 className="font-bold">
                  <Link href={`/${locale}/shop/${slug}`} className="hover:underline">
                    {product.title}
                  </Link>
                </h2>
                <p className="text-sm text-muted">{product.creator}</p>
                <p className="mt-1 text-sm">{formatGel(product.price)}</p>
                {unavailable && <p className="mt-1 text-sm font-semibold text-danger">{dict.shop.outOfStock}</p>}
                <div className="mt-3 flex flex-wrap items-center gap-3 sm:hidden">
                  <QuantityStepper id={`cart-qty-m-${slug}`} name={product.title} value={quantity} max={Math.max(1, product.maxQuantity)} onChange={(n) => cart.setQuantity(slug, n, product.maxQuantity)} labels={dict.shop} />
                  <RemoveButton slug={slug} name={product.title} dict={dict} />
                </div>
              </div>
              <div className="hidden flex-col items-end gap-3 sm:flex">
                <p className="font-display text-lg font-bold">{formatGel(lineTotal)}</p>
                <QuantityStepper id={`cart-qty-${slug}`} name={product.title} value={quantity} max={Math.max(1, product.maxQuantity)} onChange={(n) => cart.setQuantity(slug, n, product.maxQuantity)} labels={dict.shop} />
                <RemoveButton slug={slug} name={product.title} dict={dict} />
              </div>
            </li>
          );
        })}
      </ul>
      <div className="space-y-4">
        <OrderSummary
          lines={lines.map((l) => ({ slug: l.slug, title: l.product.title, quantity: l.quantity, lineTotal: l.lineTotal }))}
          subtotal={subtotal}
          delivery={null}
          total={subtotal}
          dict={dict}
        />
        <ButtonLink href={`/${locale}/shop/checkout`} className="w-full">
          {dict.shop.checkout}
        </ButtonLink>
        <ButtonLink href={`/${locale}/shop`} variant="ghost" className="w-full">
          {dict.shop.continueShopping}
        </ButtonLink>
      </div>
    </div>
  );
}

function RemoveButton({ slug, name, dict }: { slug: string; name: string; dict: Dictionary }) {
  return (
    <button
      type="button"
      onClick={() => cart.remove(slug)}
      aria-label={dict.shop.removeItem.replace("{name}", name)}
      className="min-h-11 text-sm text-muted underline underline-offset-4 hover:text-fg"
    >
      {dict.shop.remove}
    </button>
  );
}
