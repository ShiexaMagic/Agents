import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "@/i18n/config";

/**
 * Locale routing: every page lives under /ka/... or /en/...
 * Requests without a locale prefix (including "/") are redirected to the Georgian version.
 */
export function proxy(request: NextRequest) {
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
