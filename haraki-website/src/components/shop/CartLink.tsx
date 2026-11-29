"use client";

import Link from "next/link";
import { useCartCount } from "@/lib/shop/cart-store";

export function CartLink({ href, label, labelWithCount }: { href: string; label: string; labelWithCount: string }) {
  const count = useCartCount();
  return (
    <Link
      href={href}
      aria-label={count > 0 ? labelWithCount.replace("{n}", String(count)) : label}
      className="relative inline-flex h-11 w-11 items-center justify-center border border-line transition-colors hover:border-fg"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1.2 12H6.2L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      {count > 0 && (
        <span aria-hidden="true" className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-fg px-1 text-[0.65rem] font-bold text-bg">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
