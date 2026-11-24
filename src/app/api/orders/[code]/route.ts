import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Sesi Anda telah berakhir. Silakan login kembali." },
        { status: 401 }
      );
    }

    const { code } = await params;
    // Format kode bisa berupa URL encoded # (misal %23YGR-XXXXXX) atau langsung #YGR-XXXXXX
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

    // IDOR Protection: Customer HANYA boleh melihat pesanan miliknya sendiri
    if (user.role !== "ADMIN" && order.userId !== user.id) {
      return NextResponse.json(
        { error: "Anda tidak memiliki izin untuk melihat pesanan ini." },
        { status: 403 }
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
  } catch (error) {
    console.error("[Order Detail GET Error]", error);
    return NextResponse.json(
      { error: "Gagal memuat detail pesanan." },
      { status: 500 }
    );
  }
}
