import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "ar"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;
  const prefersArabic = (request.headers.get("accept-language") ?? "").toLowerCase().startsWith("ar");
  request.nextUrl.pathname = `/${prefersArabic ? "ar" : "en"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|images|favicon.ico|.*\\..*).*)"],
};
