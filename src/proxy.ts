import { NextResponse, type NextRequest } from "next/server";
import { isMaintenanceModeEnabled } from "@/lib/config/env";

const BYPASS_PREFIXES = [
  "/maintenance",
  "/api/health",
  "/api/auth",
  "/admin",
  "/sign-in",
  "/access-denied",
  "/offline",
  "/_next",
  "/brand",
  "/images",
  "/sw.js",
  "/favicon",
  "/icon",
  "/apple-icon",
];

function shouldBypassMaintenance(pathname: string): boolean {
  return BYPASS_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function hasSessionCookie(request: NextRequest): boolean {
  return Boolean(
    request.cookies.get("authjs.session-token")?.value ||
      request.cookies.get("__Secure-authjs.session-token")?.value,
  );
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (!hasSessionCookie(request)) {
      const signInUrl = new URL("/sign-in", request.url);
      signInUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
      return NextResponse.redirect(signInUrl, 307);
    }
    return NextResponse.next();
  }

  if (isMaintenanceModeEnabled() && !shouldBypassMaintenance(pathname)) {
    const maintenanceUrl = new URL("/maintenance", request.url);
    return NextResponse.redirect(maintenanceUrl, 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
