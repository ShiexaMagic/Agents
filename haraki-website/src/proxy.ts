import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { ADMIN_COOKIE, comingSoonEnabled, comingSoonHtml } from "@/lib/coming-soon";

/**
 * 1. "Coming soon" mode (src/lib/coming-soon.ts): visitors who are not logged in to the admin get
 *    the holding page (HTTP 503, "temporarily unavailable") instead of any site page.
 * 2. Locale routing: every page lives under /ka/... or /en/...
 *    Requests without a locale prefix (including "/") are redirected to the Georgian version.
 */
export function proxy(request: NextRequest) {
  if (comingSoonEnabled() && !request.cookies.has(ADMIN_COOKIE)) {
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
