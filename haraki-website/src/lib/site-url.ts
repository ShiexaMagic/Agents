/**
 * Absolute public URL of the site (no trailing slash).
 * Set SITE_URL (server) and/or NEXT_PUBLIC_SITE_URL — see .env.example.
 * Used for canonical URLs, hreflang, sitemap, Open Graph and payment callback/redirect URLs.
 */
export const siteUrl = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://haraki.ge").replace(/\/$/, "");

/** Short brand name used in the header, page titles and Open Graph. */
export const BRAND = "Haraki";
