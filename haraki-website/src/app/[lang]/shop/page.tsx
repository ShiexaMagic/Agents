import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, PageHeader } from "@/components/Section";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { getSeo, getShopItems, pageTexts } from "@/lib/cms";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const shopPage = pageTexts((await getSeo()).shop);
  return buildMetadata({ locale: lang, path: "/shop", title: shopPage.meta.title[lang], description: shopPage.meta.description[lang] });
}

export default async function ShopPage({ params }: PageProps<"/[lang]/shop">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [items, seo] = await Promise.all([getShopItems(lang), getSeo()]);
  const shopPage = pageTexts(seo.shop);
  return (
    <>
      <PageHeader eyebrow={dict.nav.shop} title={shopPage.meta.title[lang]} intro={shopPage.intro[lang]} />
      <section className="py-12 sm:py-20">
        <Container>
          <ShopGrid items={items} dict={dict} locale={lang} />
        </Container>
      </section>
    </>
  );
}
