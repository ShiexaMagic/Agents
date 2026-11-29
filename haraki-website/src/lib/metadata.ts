import type { Metadata } from "next";
import { defaultLocale, locales, localeTags, type Locale } from "@/i18n/config";
import { getSeo } from "@/lib/cms";

type Args = {
  locale: Locale;
  /** Path without the locale prefix, e.g. "" for home or "/performances". */
  path: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  /** Use the title as-is (no "| Haraki" suffix). */
  absoluteTitle?: boolean;
};

export async function buildMetadata({ locale, path, title, description, image, absoluteTitle }: Args): Promise<Metadata> {
  const seo = await getSeo();
  const siteName = seo.siteName[locale];
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeTags[l].html] = `/${l}${path}`;
  languages["x-default"] = `/${defaultLocale}${path}`;

  // SVG placeholders are not supported by social networks, fall back to the default OG image.
  const ogImage = image && !image.src.endsWith(".svg") ? image : { src: seo.ogImage ?? "/og-image.png", alt: siteName };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: description || seo.siteDescription[locale],
    alternates: { canonical: `/${locale}${path}`, languages },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: `/${locale}${path}`,
      locale: localeTags[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeTags[l].og),
      images: [{ url: ogImage.src, alt: ogImage.alt, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.src] },
  };
}
