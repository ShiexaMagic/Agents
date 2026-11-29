import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OrderResult } from "@/components/shop/OrderResult";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// The page content depends on the order (and, for card payments, on a live status check with the bank).
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/checkout/failed">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const s = getDictionary(lang).shop;
  return { title: s.failedTitle, robots: { index: false, follow: false } };
}

/** Failed landing page (also the Bank of Georgia "fail" redirect target). The order's real status always decides what is shown. */
export default async function CheckoutFailedPage({ params, searchParams }: PageProps<"/[lang]/shop/checkout/failed">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { order } = await searchParams;
  return <OrderResult locale={lang} reference={typeof order === "string" ? order : undefined} />;
}
