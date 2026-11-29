import type { MetadataRoute } from "next";
import { performances } from "@/content/performances";
import { products } from "@/content/products";
import { defaultLocale, locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/performances",
    ...performances.map((p) => `/performances/${p.slug}`),
    "/school",
    "/shop",
    ...products.map((p) => `/shop/${p.slug}`),
    "/about",
    "/gallery",
    "/contact",
  ];
  const lastModified = new Date();
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency: path.startsWith("/performances") || path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
          "x-default": `${siteUrl}/${defaultLocale}${path}`,
        },
      },
    })),
  );
}
