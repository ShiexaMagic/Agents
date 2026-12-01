import type { Metadata, Viewport } from "next";
import { Noto_Sans_Georgian, Oswald } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/Footer";
import { Header, type NavItem } from "@/components/Header";
import { CartLink } from "@/components/shop/CartLink";
import { getSeo, getSiteSettings } from "@/lib/cms";
import { hasLocale, locales, localeTags, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { BRAND, siteUrl } from "@/lib/site-url";

/*
 * FONTS (see README → Fonts)
 * - Headings: "LGV Anastasia 2025 Geo" Bold (typeface.ge, Lasha Giorgadze) — Georgian only,
 *   so Latin headings fall back to Oswald (condensed) in the same stack.
 * - Accent (short text: nav, buttons, labels, badges, meta lines): "Dachi The Lynx" Regular
 *   (typeface.ge, Mariam Chachanidze) — Tailwind class `font-accent` / `.eyebrow`.
 * - Reading text (default body, paragraphs, inputs): Noto Sans Georgian.
 */
const anastasia = localFont({
  src: "../../fonts/LGVAnastasia2025Geo-Bold.woff2",
  weight: "700",
  style: "normal",
  display: "swap",
  variable: "--font-anastasia",
  // No generic/metric fallback here: it would catch Latin glyphs before Oswald (see globals.css stack).
  fallback: [],
  adjustFontFallback: false,
  // Use this face for Georgian (incl. Mtavruli), digits and ₾ only: Latin text falls through
  // to Oswald, which is designed for it.
  declarations: [{ prop: "unicode-range", value: "U+0030-0039, U+10A0-10FF, U+1C90-1CBF, U+2D00-2D2F, U+20BE" }],
});
const dachi = localFont({
  src: "../../fonts/DachiTheLynx-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-dachi",
  fallback: ["sans-serif"],
});
const oswald = Oswald({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-oswald",
});
const notoSans = Noto_Sans_Georgian({
  subsets: ["georgian", "latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-sans-georgian",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = hasLocale(lang) ? lang : "ka";
  const seo = await getSeo();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.siteName[locale], template: `%s | ${BRAND}` },
    description: seo.siteDescription[locale],
    applicationName: seo.siteName[locale],
    formatDetection: { telephone: false },
    // Google Search Console ownership check (Settings → Ownership verification → HTML tag → content value).
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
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
  const [settings, seo] = await Promise.all([getSiteSettings(), getSeo()]);

  const items: NavItem[] = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/performances`, label: dict.nav.performances },
    { href: `/${lang}/events`, label: dict.nav.events },
    { href: `/${lang}/school`, label: dict.nav.school },
    { href: `/${lang}/shop`, label: dict.nav.shop },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/gallery`, label: dict.nav.gallery },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  // Structured data so search engines recognise the theatre under all its names (ჰარაკი / Haraki).
  const names = ["Haraki", "ჰარაკი", "Theatre Company Haraki", "თეატრალური კომპანია ჰარაკი", "Haraki Theatre", "თეატრი ჰარაკი"];
  const orgId = `${siteUrl}/#organization`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TheaterGroup", "PerformingGroup"],
        "@id": orgId,
        name: lang === "ka" ? "ჰარაკი" : "Haraki",
        alternateName: names,
        url: `${siteUrl}/${lang}`,
        logo: `${siteUrl}/logo.jpg`,
        image: `${siteUrl}/og-image.png`,
        description: seo.siteDescription[lang],
        foundingDate: "2019-04-02",
        foundingLocation: "Tbilisi, Georgia",
        email: settings.email || undefined,
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address?.[lang] || undefined,
          addressLocality: lang === "ka" ? "თბილისი" : "Tbilisi",
          addressCountry: "GE",
        },
        location: {
          "@type": "PerformingArtsTheater",
          name: lang === "ka" ? "თეატრი ჰარაკი, ღვინის ქარხანა N1" : "Haraki Theatre, Wine Factory N1",
          address: { "@type": "PostalAddress", streetAddress: settings.address?.[lang] || undefined, addressLocality: "Tbilisi", addressCountry: "GE" },
          hasMap: "https://maps.app.goo.gl/E7fLRj4QSpqapVFE8",
          geo: settings.map ? { "@type": "GeoCoordinates", latitude: settings.map.lat, longitude: settings.map.lng } : undefined,
        },
        sameAs: [...settings.social.map((s) => s.url), settings.ticketsUrl].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: lang === "ka" ? "ჰარაკი" : "Haraki",
        alternateName: names,
        inLanguage: localeTags[lang].html,
        publisher: { "@id": orgId },
      },
    ],
  };

  return (
    <html lang={localeTags[lang].html} className={`${anastasia.variable} ${dachi.variable} ${oswald.variable} ${notoSans.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <a
          href="#main"
          className="font-accent fixed top-2 left-2 z-50 -translate-y-24 bg-fg px-4 py-3 text-bg transition-transform focus:translate-y-0"
        >
          {dict.skipToContent}
        </a>
        {settings.showNotice && settings.noticeText?.[lang] && (
          <p className="font-accent border-b border-line bg-surface px-4 py-1.5 text-center text-xs text-muted">{settings.noticeText[lang]}</p>
        )}
        <Header
          locale={lang}
          brand={BRAND}
          brandSub={seo.siteName[lang]}
          items={items}
          labels={dict.nav}
          switchLabels={{ ka: getDictionary("ka").nav.switchTo, en: getDictionary("en").nav.switchTo }}
          actions={<CartLink href={`/${lang}/shop/cart`} label={dict.shop.cart} labelWithCount={dict.shop.cartWithCount} />}
        />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer locale={lang} dict={dict} items={items} contact={settings} siteName={seo.siteName} tagline={seo.tagline} />
      </body>
    </html>
  );
}
