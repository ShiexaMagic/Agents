import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, PageHeader } from "@/components/Section";
import { CheckoutForm } from "@/components/shop/CheckoutForm";
import { shopSettings } from "@/content/shop";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { availablePaymentMethods } from "@/lib/payments";
import { getShopItems } from "@/lib/shop/catalog";

// Rendered per request so the card option follows the current BOG configuration (env vars).
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/checkout">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: getDictionary(lang).shop.checkout, robots: { index: false, follow: false } };
}

export default async function CheckoutPage({ params }: PageProps<"/[lang]/shop/checkout">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <PageHeader eyebrow={dict.shop.title} title={dict.shop.checkout} />
      <Container className="py-12 sm:py-16">
        <CheckoutForm
          catalog={getShopItems(lang)}
          dict={dict}
          locale={lang}
          paymentMethods={availablePaymentMethods()}
          courierFee={shopSettings.courierFee}
          freeCourierFrom={shopSettings.freeCourierFrom}
        />
      </Container>
    </>
  );
}
