import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { registerSchema } from "@/lib/validations";
import { signSessionToken, setSessionCookie } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { parseJsonBody } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateCheck = checkRateLimit(`register:${ip}`, 5, 5 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Terlalu banyak percobaan pendaftaran. Coba lagi dalam ${rateCheck.retryAfterSeconds} detik.`,
        },
        { status: 429 }
      );
    }

    const body = await parseJsonBody(request);
    if (!body) {
      return NextResponse.json({ error: "Format data permintaan tidak valid." }, { status: 400 });
    }
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Data pendaftaran tidak valid";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { name, email, password, phone } = parsed.data;

    // Cek apakah email sudah terdaftar
    const existing = await db.user.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan gunakan email lain atau login." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    // Registrasi publik WAJIB role CUSTOMER
    const newUser = await db.user.create({
      data: {
        name,
        email,
        passwordHash,
        phone: phone || null,
        role: "CUSTOMER",
      },
    });

    // Otomatis login dengan token session
    const token = await signSessionToken({
      userId: newUser.id,
      email: newUser.email,
      role: "CUSTOMER",
      name: newUser.name,
    });

    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      message: "Pendaftaran berhasil",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      redirectTo: "/order",
    });
  } catch (error) {
    console.error("[Register Error]", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server. Silakan coba beberapa saat lagi." },
      { status: 500 }
    );
  }
}
