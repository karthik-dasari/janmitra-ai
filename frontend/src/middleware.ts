import { NextResponse, type NextRequest } from "next/server";
import { PROTECTED_ROUTES, ROUTES } from "@/constants/routes";

/**
 * Session cookie set by the API on login (httpOnly refresh token).
 * Middleware only checks presence for fast redirects; real verification
 * happens server-side on every API call.
 */
const SESSION_COOKIE = "janmitra_session";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isProtected && !request.cookies.has(SESSION_COOKIE)) {
    const loginUrl = new URL(ROUTES.login, request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/citizen/:path*",
    "/representative/:path*",
    "/department/:path*",
    "/admin/:path*",
    "/ai/:path*",
    "/settings/:path*",
    "/profile/:path*",
  ],
};
