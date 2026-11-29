import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, PageHeader } from "@/components/Section";
import { CartView } from "@/components/shop/CartView";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getShopItems } from "@/lib/shop/catalog";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/cart">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: getDictionary(lang).shop.cart, robots: { index: false, follow: true } };
}

export default async function CartPage({ params }: PageProps<"/[lang]/shop/cart">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <PageHeader eyebrow={dict.nav.shop} title={dict.shop.cart} />
      <Container className="py-12 sm:py-16">
        <CartView catalog={getShopItems(lang)} dict={dict} locale={lang} />
      </Container>
    </>
  );
}
