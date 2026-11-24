import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-jwt-key-ygerjoki-aotr-change-in-production-2026";
const encodedSecret = new TextEncoder().encode(JWT_SECRET);
const COOKIE_NAME = "yger_auth_token";

interface DecodedToken {
  sub: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  name: string;
}

async function verifyToken(token: string): Promise<DecodedToken | null> {
  try {
    const { payload } = await jwtVerify(token, encodedSecret);
    return {
      sub: payload.sub as string,
      email: payload.email as string,
      role: payload.role as "CUSTOMER" | "ADMIN",
      name: payload.name as string,
    };
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const decoded = token ? await verifyToken(token) : null;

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
      // Role admin dilarang masuk ke dashboard customer, arahkan ke admin dashboard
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
