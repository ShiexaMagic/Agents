import type { MetadataRoute } from "next";
import { getPerformances, getProducts } from "@/lib/cms";
import { defaultLocale, locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site-url";

// Regenerated on content changes (revalidatePath in the CMS hooks).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [performances, products] = await Promise.all([getPerformances(), getProducts()]);
  const paths = [
    "",
    "/performances",
    ...performances.map((p) => `/performances/${p.slug}`),
    "/events",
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
