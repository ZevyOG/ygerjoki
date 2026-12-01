import { SignJWT, jwtVerify } from "jose";

export const COOKIE_NAME = "yger_auth_token";

export interface TokenPayload {
  userId: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  name: string;
}

function getEncodedSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET?.trim();

  if (process.env.NODE_ENV === "production") {
    if (!secret || secret.length < 16) {
      throw new Error(
        "JWT_SECRET belum dikonfigurasi atau terlalu pendek di environment production."
      );
    }
    return new TextEncoder().encode(secret);
  }

  return new TextEncoder().encode(
    secret || "dev-only-jwt-secret-ygerjoki-local-testing"
  );
}

/**
 * Buat JWT session token dengan masa berlaku 7 hari
 */
export async function signSessionToken(payload: TokenPayload): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getEncodedSecret());
}

/**
 * Verifikasi token JWT
 */
export async function verifySessionToken(
  token: string
): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getEncodedSecret());
    if (!payload.sub || !payload.email || !payload.role || !payload.name) {
      return null;
    }
    return {
      userId: payload.sub as string,
      email: payload.email as string,
      role: payload.role === "ADMIN" ? "ADMIN" : "CUSTOMER",
      name: payload.name as string,
    };
  } catch {
    return null;
  }
}
