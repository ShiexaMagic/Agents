import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { ADMIN_COOKIE, PREVIEW_COOKIE, comingSoonEnabled, comingSoonHtml, previewKey } from "@/lib/coming-soon";

/**
 * 1. "Coming soon" mode (src/lib/coming-soon.ts): visitors who are not logged in to the admin (and
 *    have not opened the private preview link) get
 *    the holding page (HTTP 503, "temporarily unavailable") instead of any site page.
 * 2. Locale routing: every page lives under /ka/... or /en/...
 *    Requests without a locale prefix (including "/") are redirected to the Georgian version.
 */
export function proxy(request: NextRequest) {
  // Private preview link (?preview=<key>): remember this browser, then continue without the parameter.
  const key = previewKey();
  if (request.nextUrl.searchParams.get("preview") === key) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("preview");
    const res = NextResponse.redirect(url);
    res.cookies.set(PREVIEW_COOKIE, key, { maxAge: 60 * 60 * 24 * 30, path: "/", httpOnly: true, sameSite: "lax", secure: true });
    return res;
  }
  const canPreview = request.cookies.has(ADMIN_COOKIE) || request.cookies.get(PREVIEW_COOKIE)?.value === key;
  if (comingSoonEnabled() && !canPreview) {
    return new NextResponse(comingSoonHtml(), {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Retry-After": "86400",
        "Cache-Control": "no-store",
      },
    });
  }

  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API routes, the Payload admin (/admin) and CMS API (/cms-api), Next.js internals, metadata files and anything with a file extension (images, logo.svg…)
  matcher: ["/((?!api|cms-api|admin|_next|.*\\..*).*)"],
};
