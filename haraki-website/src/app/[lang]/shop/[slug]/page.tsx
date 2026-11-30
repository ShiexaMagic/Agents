import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/Icons";
import { Container } from "@/components/Section";
import { AddToCart } from "@/components/shop/AddToCart";
import { StockBadge } from "@/components/shop/StockBadge";
import { getProductBySlug, getProducts, getSiteSettings, PLACEHOLDER_IMG } from "@/lib/cms";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { formatGel, toShopItem } from "@/lib/shop/catalog";
import { siteUrl } from "@/lib/site-url";

// New products added in the admin render on first request (no rebuild needed).
export const dynamicParams = true;

export async function generateStaticParams() {
  const products = await getProducts();
  return locales.flatMap((lang) => products.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = await getProductBySlug(slug);
  if (!hasLocale(lang) || !p) return {};
  return buildMetadata({
    locale: lang,
    path: `/shop/${slug}`,
    title: p.title[lang],
    description: p.description[lang][0] ?? p.title[lang],
    image: p.images[0] ? { src: p.images[0].large, alt: p.images[0].alt[lang] } : undefined,
  });
}

export default async function ProductPage({ params }: PageProps<"/[lang]/shop/[slug]">) {
  const { lang, slug } = await params;
  const p = await getProductBySlug(slug);
  if (!hasLocale(lang) || !p) notFound();
  const dict = getDictionary(lang);
  const settings = await getSiteSettings();
  const item = toShopItem(p, lang, settings.shop.maxQuantityPerItem);
  const [main, ...rest] = p.images.length ? p.images : [{ ...PLACEHOLDER_IMG, alt: p.title }];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": p.category === "books" ? "Book" : "Product",
    name: p.title[lang],
    description: p.description[lang].join(" "),
    image: p.images.map((i) => (i.large.startsWith("http") ? i.large : `${siteUrl}${i.large}`)),
    offers: {
      "@type": "Offer",
      priceCurrency: "GEL",
      price: p.price,
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${siteUrl}/${lang}/shop/${p.slug}`,
    },
  };

  return (
    <Container className="py-10 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href={`/${lang}/shop`} className="eyebrow inline-flex min-h-11 items-center gap-2 hover:text-fg">
        <ArrowIcon className="rotate-180" /> {dict.shop.title}
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-3">
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
            <Image src={main.large} alt={main.alt[lang]} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          {rest.length > 0 && (
            <ul className="grid grid-cols-3 gap-3">
              {rest.map((img) => (
                <li key={img.src} className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                  <Image src={img.src} alt={img.alt[lang]} fill sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover" />
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <p className="eyebrow">{p.category === "books" ? dict.shop.books : dict.shop.posters}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{p.title[lang]}</h1>
          <p className="mt-3 text-lg text-muted">{p.creator[lang]}</p>
          <p className="mt-8 font-display text-4xl font-bold">{formatGel(p.price)}</p>
          <StockBadge stock={p.stock} dict={dict} className="mt-3 text-sm" />
          <div className="mt-8">
            <AddToCart slug={p.slug} maxQuantity={item.maxQuantity} dict={dict} cartHref={`/${lang}/shop/cart`} />
          </div>
          <div className="measure mt-10 space-y-4 border-t border-line pt-8 text-lg">
            {p.description[lang].map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
            <div>
              <dt className="eyebrow">{p.category === "books" ? dict.shop.author : dict.shop.designer}</dt>
              <dd className="mt-1">{p.creator[lang]}</dd>
            </div>
            <div>
              <dt className="eyebrow">{dict.shop.format}</dt>
              <dd className="mt-1">{p.format[lang]}</dd>
            </div>
          </dl>
        </div>
      </div>
    </Container>
  );
}
