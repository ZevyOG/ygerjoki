import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { updateOrderStatusSchema } from "@/lib/validations";
import { parseJsonBody } from "@/lib/utils";
import { generateWhatsAppLink } from "@/lib/whatsapp";

// GET: Ambil detail pesanan (admin bisa akses semua pesanan)
export async function GET(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    await requireAdmin();

    const { code } = await params;
    const decodedCode = decodeURIComponent(code);

    const order = await db.order.findFirst({
      where: {
        OR: [{ code: decodedCode }, { code: `#${decodedCode.replace(/^#/, "")}` }],
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    const whatsappUrl = generateWhatsAppLink({
      orderCode: order.code,
      customerName: order.user.name,
      robloxUsername: order.robloxUsername,
      serviceType: order.serviceType as "LEVEL" | "PRESTIGE",
      detailSummary: order.detailSummary,
      originalPrice: order.originalPrice,
      discount: order.discount,
      totalPrice: order.totalPrice,
      note: order.note,
    });

    return NextResponse.json({ order, whatsappUrl });
  } catch (error: unknown) {
    if ((error as Error).message === "UNAUTHORIZED" || (error as Error).message === "FORBIDDEN") {
      return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
    }
    console.error("[Admin Order Detail GET Error]", error);
    return NextResponse.json({ error: "Gagal memuat detail pesanan." }, { status: 500 });
  }
}

// PATCH: Update status & admin note (sudah ada di file ini)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    await requireAdmin();

    const { code } = await params;
    const decodedCode = decodeURIComponent(code);

    const body = await parseJsonBody(request);
    if (!body) {
      return NextResponse.json({ error: "Format data permintaan tidak valid." }, { status: 400 });
    }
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
        adminNote:
          parsed.data.adminNote !== undefined
            ? parsed.data.adminNote || null
            : order.adminNote,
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
