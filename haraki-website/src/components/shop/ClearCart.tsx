"use client";

import { useEffect } from "react";
import { cart } from "@/lib/shop/cart-store";

/** Empties the cart once an order has been accepted (rendered on the success page). */
export function ClearCart() {
  useEffect(() => {
    cart.clear();
  }, []);
  return null;
}
