import { NextResponse, type NextRequest } from "next/server";

/**
 * Every page lives under /en or /es. Paths without a language prefix
 * (the bare domain, old /work/... links) redirect to the visitor's
 * language: Spanish for es-* browsers, English for everyone else.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accept = request.headers.get("accept-language") ?? "";
  const lang = accept.trim().toLowerCase().startsWith("es") ? "es" : "en";
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip already-prefixed paths, Next internals and any file with an extension.
  matcher: ["/((?!en(?:/|$)|es(?:/|$)|_next|.*\\..*).*)"],
};
