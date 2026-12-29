import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/app/i18n";

/**
 * Languages in the address. English (the default) has no prefix: /about is served by app/[lang]/about with lang = "en".
 * Other languages keep their prefix (/uk/about). The prefix of the default language is removed (/en/about → /about),
 * so each page has one address per language.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  const hasPrefix = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasPrefix) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals, Storybook and files with an extension (cv.pdf, favicon.ico, images).
  matcher: ["/((?!_next|storybook|.*\\..*).*)"],
};
