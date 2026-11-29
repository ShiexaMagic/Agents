import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, PageHeader } from "@/components/Section";
import { CheckoutForm } from "@/components/shop/CheckoutForm";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { availablePaymentMethods } from "@/lib/payments";
import { getShopItems, getSiteSettings } from "@/lib/cms";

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
  const { shop } = await getSiteSettings();
  return (
    <>
      <PageHeader eyebrow={dict.shop.title} title={dict.shop.checkout} />
      <Container className="py-12 sm:py-16">
        <CheckoutForm
          catalog={await getShopItems(lang)}
          dict={dict}
          locale={lang}
          paymentMethods={availablePaymentMethods()}
          courierFee={shop.courierFee}
          freeCourierFrom={shop.freeCourierFrom}
        />
      </Container>
    </>
  );
}
