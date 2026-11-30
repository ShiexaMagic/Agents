"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { formatGel, type ShopItem } from "@/lib/shop/catalog";
import { StockBadge } from "./StockBadge";

type Filter = "all" | ShopItem["category"];

export function ShopGrid({ items, dict, locale }: { items: ShopItem[]; dict: Dictionary; locale: Locale }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: dict.shop.all },
    { id: "books", label: dict.shop.books },
    { id: "posters", label: dict.shop.posters },
  ];

  return (
    <>
      <div role="group" aria-label={dict.shop.filterLabel} className="mb-8 flex flex-wrap gap-2">
        {filters.filter((f) => f.id === "all" || items.some((i) => i.category === f.id)).map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className="font-accent min-h-11 border border-line px-5 text-sm transition-colors hover:border-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
          >
            {f.label}
            <span className="ml-2 text-xs opacity-70">
              {f.id === "all" ? items.length : items.filter((i) => i.category === f.id).length}
            </span>
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {visible.map((item) => (
          <li key={item.slug}>
            <article className="group relative flex h-full flex-col">
              <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className={`object-cover transition-transform duration-700 group-hover:scale-105 ${item.stock <= 0 ? "opacity-50" : ""}`}
                />
                <span className="font-accent absolute top-0 left-0 bg-accent px-2 py-1 text-[0.7rem] text-accent-fg">
                  {item.category === "books" ? dict.shop.books : dict.shop.posters}
                </span>
              </div>
              <h2 className="mt-4 text-base font-bold sm:text-lg">
                <Link href={`/${locale}/shop/${item.slug}`} className="after:absolute after:inset-0">
                  {item.title}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted">{item.creator}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                <span className="font-display text-lg font-bold">{formatGel(item.price)}</span>
                <StockBadge stock={item.stock} dict={dict} />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
