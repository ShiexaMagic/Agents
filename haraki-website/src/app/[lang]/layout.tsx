import type { Metadata, Viewport } from "next";
import { Noto_Sans_Georgian, Noto_Serif_Georgian } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/Footer";
import { Header, type NavItem } from "@/components/Header";
import { CartLink } from "@/components/shop/CartLink";
import { site } from "@/content/site";
import { hasLocale, locales, localeTags, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteUrl } from "@/lib/site-url";

const sans = Noto_Sans_Georgian({
  subsets: ["georgian", "latin", "latin-ext"],
  variable: "--font-noto-sans-georgian",
  display: "swap",
});
const serif = Noto_Serif_Georgian({
  subsets: ["georgian", "latin", "latin-ext"],
  variable: "--font-noto-serif-georgian",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = hasLocale(lang) ? lang : "ka";
  return {
    metadataBase: new URL(siteUrl),
    title: { default: site.fullName[locale], template: `%s | ${site.name}` },
    description: site.description[locale],
    applicationName: site.fullName[locale],
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const items: NavItem[] = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/performances`, label: dict.nav.performances },
    { href: `/${lang}/school`, label: dict.nav.school },
    { href: `/${lang}/shop`, label: dict.nav.shop },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/gallery`, label: dict.nav.gallery },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  return (
    <html lang={localeTags[lang].html} className={`${sans.variable} ${serif.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-2 left-2 z-50 -translate-y-24 bg-fg px-4 py-3 font-semibold text-bg transition-transform focus:translate-y-0"
        >
          {dict.skipToContent}
        </a>
        {site.showPlaceholderNotice && (
          <p className="border-b border-line bg-surface px-4 py-1.5 text-center text-xs text-muted">{dict.placeholderNotice}</p>
        )}
        <Header
          locale={lang}
          brand={site.name}
          brandSub={site.fullName[lang]}
          items={items}
          labels={dict.nav}
          switchLabels={{ ka: getDictionary("ka").nav.switchTo, en: getDictionary("en").nav.switchTo }}
          actions={<CartLink href={`/${lang}/shop/cart`} label={dict.shop.cart} labelWithCount={dict.shop.cartWithCount} />}
        />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer locale={lang} dict={dict} items={items} />
      </body>
    </html>
  );
}
