import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { updateOrderStatusSchema } from "@/lib/validations";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    await requireAdmin();

    const { code } = await params;
    const decodedCode = decodeURIComponent(code);

    const body = await request.json();
    const parsed = updateOrderStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data status tidak valid." },
        { status: 400 }
      );
    }

    const order = await db.order.findFirst({
      where: {
        OR: [{ code: decodedCode }, { code: `#${decodedCode.replace(/^#/, "")}` }],
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
    }

    const updated = await db.order.update({
      where: { id: order.id },
      data: {
        status: parsed.data.status,
        adminNote: parsed.data.adminNote !== undefined ? parsed.data.adminNote : order.adminNote,
      },
    });

    return NextResponse.json({
      success: true,
      message: `Status pesanan berhasil diperbarui menjadi ${updated.status}`,
      order: updated,
    });
  } catch (error: unknown) {
    if ((error as Error).message === "UNAUTHORIZED" || (error as Error).message === "FORBIDDEN") {
      return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
    }
    console.error("[Admin Order PATCH Error]", error);
    return NextResponse.json({ error: "Gagal memperbarui status pesanan." }, { status: 500 });
  }
}
