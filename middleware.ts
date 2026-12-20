import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "@/lib/i18n";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  const accept = req.headers.get("accept-language")?.toLowerCase() ?? "";
  const preferred = accept
    .split(",")
    .map((part) => part.trim().slice(0, 2))
    .find((code) => (locales as readonly string[]).includes(code));
  const lang = preferred ?? defaultLocale;

  const url = req.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|icon.svg|portrait|photos|og|robots.txt|sitemap.xml).*)"],
};
