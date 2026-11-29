"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { useCart } from "@/lib/shop/cart-store";
import type { ShopItem } from "@/lib/shop/catalog";
import {
  checkoutFieldOrder,
  normalizeCheckout,
  validateCheckout,
  type CheckoutErrorCode,
  type CheckoutField,
  type PaymentMethod,
} from "@/lib/shop/checkout-validation";
import { ButtonLink, buttonClass } from "../Button";
import { Honeypot, TextArea, TextField } from "../FormFields";
import { ErrorSummary } from "../FormStatus";
import { useCartLines } from "./CartView";
import { OrderSummary } from "./OrderSummary";
import { useHydrated } from "./useHydrated";

type Props = {
  catalog: ShopItem[];
  dict: Dictionary;
  locale: Locale;
  paymentMethods: PaymentMethod[];
  courierFee: number;
  freeCourierFrom: number;
};

type ServerError = keyof Dictionary["shop"]["errors"];

export function CheckoutForm({ catalog, dict, locale, paymentMethods, courierFee, freeCourierFrom }: Props) {
  const hydrated = useHydrated();
  const router = useRouter();
  const items = useCart();
  const { lines, subtotal } = useCartLines(catalog);
  const [delivery, setDelivery] = useState<"pickup" | "courier">("pickup");
  const [payment, setPayment] = useState<PaymentMethod>("cash");
  const [errors, setErrors] = useState<Partial<Record<CheckoutField, CheckoutErrorCode>>>({});
  const [serverError, setServerError] = useState<ServerError | null>(null);
  const [pending, setPending] = useState(false);

  const f = dict.form;
  const s = dict.shop;
  const deliveryFee = delivery === "courier" && !(freeCourierFrom > 0 && subtotal >= freeCourierFrom) ? courierFee : 0;
  const cardAvailable = paymentMethods.includes("card_bog");

  if (!hydrated) return <div className="h-96 animate-pulse border border-line bg-surface" aria-hidden="true" />;
  if (lines.length === 0) {
    return (
      <div className="border border-line p-10 text-center">
        <p className="text-lg">{s.emptyCart}</p>
        <ButtonLink href={`/${locale}/shop`} variant="outline" className="mt-6">
          {s.continueShopping}
        </ButtonLink>
      </div>
    );
  }

  const msg = (code?: CheckoutErrorCode) => (!code ? undefined : code === "choice" ? s.errors.choice : f.errors[code]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const input = normalizeCheckout(raw);
    const result = validateCheckout(input, paymentMethods);
    setErrors(result.errors);
    if (!result.ok) {
      const first = checkoutFieldOrder.find((k) => result.errors[k]);
      if (first) document.getElementById(`checkout-${first}`)?.focus();
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Only slugs + quantities are sent; the server prices the order itself.
        body: JSON.stringify({ ...input, website: raw.website ?? "", locale, items }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        if (json.redirectUrl) {
          window.location.assign(json.redirectUrl);
          return;
        }
        router.push(`/${locale}/shop/checkout/success?order=${encodeURIComponent(json.reference)}`);
        return;
      }
      if (json.error === "validation" && json.errors) setErrors(json.errors);
      setServerError(json.error && json.error in s.errors ? json.error : "server");
      setPending(false);
    } catch {
      setServerError("server");
      setPending(false);
    }
  }

  const common = { optionalLabel: f.optional, requiredLabel: f.required };
  const hasErrors = Object.keys(errors).length > 0;
  const radioCard =
    "flex cursor-pointer gap-3 border border-line p-4 transition-colors hover:border-fg has-[:checked]:border-fg has-[:checked]:bg-surface-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fg";

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <form
        onSubmit={onSubmit}
        onChange={(e) => {
          // Clear a field's error as soon as the customer edits it.
          const name = (e.target as unknown as HTMLInputElement).name as CheckoutField;
          if (name && errors[name]) {
            const next = { ...errors };
            delete next[name];
            setErrors(next);
          }
        }}
        noValidate
        className="relative space-y-10"
        aria-busy={pending}
      >
        <Honeypot />
        {(hasErrors || serverError) && (
          <ErrorSummary message={serverError ? s.errors[serverError] : f.fixErrors} />
        )}

        <fieldset className="grid gap-6 sm:grid-cols-2">
          <legend className="mb-4 font-display text-2xl font-bold">{s.customer}</legend>
          <TextField {...common} className="sm:col-span-2" id="checkout-name" name="name" label={f.name} required autoComplete="name" error={msg(errors.name)} />
          <TextField {...common} id="checkout-phone" name="phone" label={f.phone} required type="tel" inputMode="tel" autoComplete="tel" placeholder="+995 5XX XX XX XX" error={msg(errors.phone)} />
          <TextField {...common} id="checkout-email" name="email" label={f.email} required type="email" autoComplete="email" error={msg(errors.email)} />
        </fieldset>

        <fieldset aria-describedby={errors.delivery ? "checkout-delivery-error" : undefined}>
          <legend className="mb-4 font-display text-2xl font-bold">{s.deliveryTitle}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(["pickup", "courier"] as const).map((m) => (
              <label key={m} className={radioCard}>
                <input
                  id={m === "pickup" ? "checkout-delivery" : undefined}
                  type="radio"
                  name="delivery"
                  value={m}
                  checked={delivery === m}
                  onChange={() => setDelivery(m)}
                  className="mt-1 h-4 w-4 accent-current"
                />
                <span>
                  <span className="block font-semibold">{m === "pickup" ? s.pickup : s.courier}</span>
                  <span className="text-sm text-muted">
                    {m === "pickup" ? s.deliveryFree : courierFee === 0 ? s.deliveryFree : `${courierFee} ₾`}
                  </span>
                </span>
              </label>
            ))}
          </div>
          {errors.delivery && (
            <p id="checkout-delivery-error" className="mt-2 text-sm font-semibold text-danger">
              {msg(errors.delivery)}
            </p>
          )}
          {freeCourierFrom > 0 && <p className="mt-3 text-sm text-muted">{s.freeDeliveryFrom.replace("{amount}", `${freeCourierFrom} ₾`)}</p>}
          {delivery === "courier" && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <p className="text-sm font-semibold sm:col-span-2">{s.city}</p>
              <TextField {...common} className="sm:col-span-2" id="checkout-address" name="address" label={s.address} required autoComplete="street-address" error={msg(errors.address)} />
              <TextField {...common} className="sm:col-span-2" id="checkout-district" name="district" label={s.district} autoComplete="address-line2" error={msg(errors.district)} />
            </div>
          )}
        </fieldset>

        <fieldset aria-describedby={errors.payment ? "checkout-payment-error" : undefined}>
          <legend className="mb-4 font-display text-2xl font-bold">{s.paymentTitle}</legend>
          <div className="grid gap-3">
            {(["cash", "bank_transfer", "card_bog"] as const).map((m, i) => {
              const disabled = m === "card_bog" && !cardAvailable;
              const title = m === "cash" ? s.payCash : m === "bank_transfer" ? s.payBank : s.payCard;
              const note = m === "cash" ? s.payCashNote : m === "bank_transfer" ? s.payBankNote : disabled ? s.cardUnavailable : s.payCardNote;
              return (
                <label key={m} className={`${radioCard} ${disabled ? "cursor-not-allowed opacity-50 hover:border-line" : ""}`}>
                  <input
                    id={i === 0 ? "checkout-payment" : undefined}
                    type="radio"
                    name="payment"
                    value={m}
                    checked={payment === m}
                    disabled={disabled}
                    onChange={() => setPayment(m)}
                    className="mt-1 h-4 w-4 accent-current"
                  />
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="text-sm text-muted">{note}</span>
                  </span>
                </label>
              );
            })}
          </div>
          {errors.payment && (
            <p id="checkout-payment-error" className="mt-2 text-sm font-semibold text-danger">
              {msg(errors.payment)}
            </p>
          )}
        </fieldset>

        <TextArea {...common} id="checkout-notes" name="notes" label={s.notes} rows={3} error={msg(errors.notes)} />

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={pending} className={buttonClass("solid", "w-full sm:w-auto disabled:opacity-60")}>
            {pending ? s.placingOrder : payment === "card_bog" ? s.payAndOrder : s.placeOrder}
          </button>
          <ButtonLink href={`/${locale}/shop/cart`} variant="ghost">
            {s.backToCart}
          </ButtonLink>
        </div>
      </form>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <OrderSummary
          lines={lines.map((l) => ({ slug: l.slug, title: l.product.title, quantity: l.quantity, lineTotal: l.lineTotal }))}
          subtotal={subtotal}
          delivery={deliveryFee}
          total={subtotal + deliveryFee}
          dict={dict}
        />
      </div>
    </div>
  );
}
