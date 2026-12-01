import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE_NAME, verifySessionToken } from "@/lib/jwt";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const decoded = token ? await verifySessionToken(token) : null;

  // 1. Jalur Admin: /admin, /admin/*
  if (pathname.startsWith("/admin")) {
    if (!decoded) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (decoded.role !== "ADMIN") {
      // Role customer dilarang masuk admin
      return NextResponse.redirect(new URL("/order", request.url));
    }
    return NextResponse.next();
  }

  // 2. Jalur Khusus Customer: /order, /pesanan, /profil
  const isCustomerRoute =
    pathname.startsWith("/order") ||
    pathname.startsWith("/pesanan") ||
    pathname.startsWith("/profil");

  if (isCustomerRoute) {
    if (!decoded) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (decoded.role === "ADMIN") {
      // Role admin diarahkan ke admin dashboard
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  // 3. Jalur Login & Register: jika sudah login, redirect sesuai role
  if (pathname === "/login" || pathname === "/register") {
    if (decoded) {
      if (decoded.role === "ADMIN") {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      return NextResponse.redirect(new URL("/order", request.url));
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/order/:path*",
    "/pesanan/:path*",
    "/profil/:path*",
    "/login",
    "/register",
  ],
};
