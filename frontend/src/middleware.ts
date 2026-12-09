import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_EXACT_ROUTES = new Set(["/"]);
const PUBLIC_PREFIX_ROUTES = [
  "/about",
  "/contact",
  "/engineering",
  "/projects",
  "/invites",
];
const AUTH_ROUTES = ["/login", "/signup"];

type JwtClaims = {
  exp?: number;
  role?: string;
};

function matchesPrefix(pathname: string, prefixes: string[]): boolean {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function parseJwtClaims(token: string): JwtClaims | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const json = atob(padded);
    return JSON.parse(json) as JwtClaims;
  } catch {
    return null;
  }
}

function isTokenUnexpired(claims: JwtClaims | null): boolean {
  if (!claims) return false;
  if (typeof claims.exp !== "number") return true;
  return claims.exp * 1000 > Date.now();
}

function getSafeRedirect(target: string | null): string {
  if (target && target.startsWith("/") && !target.startsWith("//")) {
    return target;
  }
  return "/playground";
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const isAuthRoute = matchesPrefix(pathname, AUTH_ROUTES);
  const isPublicPortfolioRoute =
    PUBLIC_EXACT_ROUTES.has(pathname) ||
    matchesPrefix(pathname, PUBLIC_PREFIX_ROUTES);

  const accessToken = request.cookies.get("access_token")?.value;
  const refreshToken = request.cookies.get("refresh_token")?.value;
  const claims = accessToken ? parseJwtClaims(accessToken) : null;
  const hasValidAccessToken = isTokenUnexpired(claims);
  const hasSessionCookie = hasValidAccessToken || Boolean(refreshToken);

  if (isAuthRoute) {
    if (hasValidAccessToken) {
      const target = getSafeRedirect(request.nextUrl.searchParams.get("redirect"));
      return NextResponse.redirect(new URL(target, request.url));
    }
    return NextResponse.next();
  }

  if (isPublicPortfolioRoute) {
    return NextResponse.next();
  }

  // All remaining routes (/playground, /whiteboard, /document, /game, /random, /company/*, /admin/*)
  // require an active session.
  if (!hasSessionCookie) {
    const loginUrl = new URL("/login", request.url);
    const requestedPath = `${pathname}${search}`;
    if (requestedPath && requestedPath !== "/") {
      loginUrl.searchParams.set("redirect", requestedPath);
    }
    return NextResponse.redirect(loginUrl);
  }

  // Coarse role gate at the edge when access token claims are readable;
  // AuthGuard and backend APIs enforce cryptographic + DB role checks as well.
  if (hasValidAccessToken && claims?.role) {
    if (
      matchesPrefix(pathname, ["/admin", "/playground/companies"]) &&
      claims.role !== "super_admin"
    ) {
      return NextResponse.redirect(new URL("/playground", request.url));
    }
    if (
      matchesPrefix(pathname, ["/company", "/playground/team"]) &&
      claims.role !== "company_admin" &&
      claims.role !== "super_admin"
    ) {
      return NextResponse.redirect(new URL("/playground", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
