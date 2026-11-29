"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
/** false during SSR and hydration, true afterwards — avoids flashing an "empty cart" before localStorage is read. */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}
