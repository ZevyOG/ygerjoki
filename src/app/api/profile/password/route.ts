import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { changePasswordSchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";
import { parseJsonBody } from "@/lib/utils";

export async function PATCH(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Sesi Anda telah berakhir. Silakan login kembali." }, { status: 401 });
    }

    const rateCheck = checkRateLimit(`password:${user.id}`, 5, 5 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Terlalu banyak percobaan ubah kata sandi. Coba lagi dalam ${rateCheck.retryAfterSeconds} detik.`,
        },
        { status: 429 }
      );
    }

    const body = await parseJsonBody(request);
    if (!body) {
      return NextResponse.json({ error: "Format data permintaan tidak valid." }, { status: 400 });
    }
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Data kata sandi tidak valid" }, { status: 400 });
    }

    // Ambil user lengkap beserta passwordHash
    const fullUser = await db.user.findUnique({
      where: { id: user.id },
    });

    if (!fullUser) {
      return NextResponse.json({ error: "Pengguna tidak ditemukan." }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(parsed.data.currentPassword, fullUser.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: "Kata sandi saat ini tidak cocok." }, { status: 400 });
    }

    const newHash = await bcrypt.hash(parsed.data.newPassword, 10);
    await db.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    return NextResponse.json({
      success: true,
      message: "Kata sandi berhasil diubah.",
    });
  } catch (error) {
    console.error("[Change Password Error]", error);
    return NextResponse.json({ error: "Gagal mengganti kata sandi." }, { status: 500 });
  }
}
