/**
 * Checkout validation shared by the browser and the /api/orders route handler.
 * Returns error codes; the UI translates them (form.errors.* and shop.errors.*).
 */
import type { ErrorCode } from "@/lib/validation";

export type DeliveryMethod = "pickup" | "courier";
export type PaymentMethod = "cash" | "bank_transfer" | "card_bog";
export const deliveryMethods: DeliveryMethod[] = ["pickup", "courier"];
export const paymentMethods: PaymentMethod[] = ["cash", "bank_transfer", "card_bog"];

export type CheckoutInput = {
  name: string;
  phone: string;
  email: string;
  delivery: string;
  address: string;
  district: string;
  notes: string;
  payment: string;
};
export type CheckoutField = keyof CheckoutInput;
export const checkoutFieldOrder: CheckoutField[] = ["name", "phone", "email", "delivery", "address", "district", "notes", "payment"];

export type CheckoutErrorCode = ErrorCode | "choice";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s\-()]{9,20}$/;

export function normalizeCheckout(raw: Record<string, unknown>): CheckoutInput {
  const s = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string).trim() : "");
  return {
    name: s("name"),
    phone: s("phone"),
    email: s("email"),
    delivery: s("delivery"),
    address: s("address"),
    district: s("district"),
    notes: s("notes"),
    payment: s("payment"),
  };
}

export function validateCheckout(d: CheckoutInput, allowedPayments: readonly string[] = paymentMethods) {
  const errors: Partial<Record<CheckoutField, CheckoutErrorCode>> = {};
  if (!d.name) errors.name = "required";
  else if (d.name.length > 120) errors.name = "tooLong";

  if (!d.phone) errors.phone = "required";
  else if (!PHONE.test(d.phone) || d.phone.replace(/\D/g, "").length < 9) errors.phone = "phone";

  if (!d.email) errors.email = "required";
  else if (!EMAIL.test(d.email) || d.email.length > 200) errors.email = "email";

  if (!deliveryMethods.includes(d.delivery as DeliveryMethod)) errors.delivery = "choice";
  if (d.delivery === "courier") {
    if (!d.address) errors.address = "required";
    else if (d.address.length > 300) errors.address = "tooLong";
    if (d.district.length > 100) errors.district = "tooLong";
  }
  if (d.notes.length > 1000) errors.notes = "tooLong";
  if (!allowedPayments.includes(d.payment)) errors.payment = "choice";

  return { errors, ok: Object.keys(errors).length === 0 };
}
