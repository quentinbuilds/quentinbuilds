import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/lib/i18n";

/** Sends visitors without a language in the address to the one their browser prefers. */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (isLocale(pathname.split("/")[1] ?? "")) return;
  const lang = (req.headers.get("accept-language") ?? "").toLowerCase().split(",").map((p) => p.trim().slice(0, 2)).find(isLocale) ?? defaultLocale;
  const url = req.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
