import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const publicPaths = ["/login", "/api/login", "/favicon.ico"];

  const isPublicPath =
    publicPaths.includes(pathname) ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images");

  if (isPublicPath) {
    return NextResponse.next();
  }

  const authCookie = request.cookies.get("auth")?.value;
  const expected = process.env.APP_SESSION_SECRET;

  if (!expected || authCookie !== expected) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};