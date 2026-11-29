"use client";

import Link from "next/link";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { cart, useCart } from "@/lib/shop/cart-store";
import { buttonClass } from "../Button";
import { QuantityStepper } from "./QuantityStepper";

export function AddToCart({ slug, maxQuantity, dict, cartHref }: { slug: string; maxQuantity: number; dict: Dictionary; cartHref: string }) {
  const items = useCart();
  const inCart = items.find((i) => i.slug === slug)?.quantity ?? 0;
  const available = Math.max(0, maxQuantity - inCart);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (maxQuantity <= 0) {
    return (
      <button type="button" disabled className={buttonClass("outline", "w-full cursor-not-allowed opacity-50 sm:w-auto")}>
        {dict.shop.outOfStock}
      </button>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <QuantityStepper id={`qty-${slug}`} value={Math.min(qty, Math.max(1, available))} max={Math.max(1, available)} onChange={setQty} labels={dict.shop} />
        <button
          type="button"
          disabled={available <= 0}
          onClick={() => {
            cart.add(slug, Math.min(qty, available), maxQuantity);
            setQty(1);
            setAdded(true);
          }}
          className={buttonClass("solid", "flex-1 disabled:opacity-50 sm:flex-none")}
        >
          {dict.shop.addToCart}
        </button>
      </div>
      <p aria-live="polite" className="mt-3 min-h-6 text-sm">
        {added && (
          <>
            ✓ {dict.shop.added} ·{" "}
            <Link href={cartHref} className="font-semibold underline underline-offset-4">
              {dict.shop.viewCart}
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
