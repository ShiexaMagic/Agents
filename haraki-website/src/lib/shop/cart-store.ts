"use client";

import { useSyncExternalStore } from "react";

/**
 * Client-side cart persisted in localStorage (per browser).
 * Only slugs and quantities are stored — prices always come from the product data,
 * and the server recomputes everything when an order is placed.
 */
export type CartItem = { slug: string; quantity: number };

const KEY = "haraki-cart-v1";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let items: CartItem[] | null = null;

function read(): CartItem[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed
      .filter((i) => i && typeof i.slug === "string" && Number.isInteger(i.quantity) && i.quantity > 0)
      .map((i) => ({ slug: i.slug, quantity: Math.min(i.quantity, 99) }));
  } catch {
    return EMPTY;
  }
}

function write(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode / storage disabled: the cart still works for this page session.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      items = read();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => (items ??= read());
const getServerSnapshot = () => EMPTY;

export const cart = {
  add(slug: string, quantity = 1, max = 10) {
    const current = getSnapshot();
    const existing = current.find((i) => i.slug === slug);
    write(
      existing
        ? current.map((i) => (i.slug === slug ? { ...i, quantity: Math.min(i.quantity + quantity, max) } : i))
        : [...current, { slug, quantity: Math.min(quantity, max) }],
    );
  },
  setQuantity(slug: string, quantity: number, max = 10) {
    if (quantity <= 0) return cart.remove(slug);
    write(getSnapshot().map((i) => (i.slug === slug ? { ...i, quantity: Math.min(quantity, max) } : i)));
  },
  remove(slug: string) {
    write(getSnapshot().filter((i) => i.slug !== slug));
  },
  clear() {
    write([]);
  },
};

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useCartCount() {
  return useCart().reduce((n, i) => n + i.quantity, 0);
}
