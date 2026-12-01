import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { createOrderSchema } from "@/lib/validations";
import { calculateOrderPrice } from "@/lib/pricing";
import { generateOrderCode, parseJsonBody } from "@/lib/utils";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { checkRateLimit } from "@/lib/rate-limit";

// GET: Ambil semua pesanan milik user aktif (IDOR protected)
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Sesi Anda telah berakhir. Silakan login kembali." },
        { status: 401 }
      );
    }

    const orders = await db.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        code: true,
        serviceType: true,
        detailSummary: true,
        robloxUsername: true,
        originalPrice: true,
        discount: true,
        totalPrice: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("[Orders GET Error]", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar pesanan." },
      { status: 500 }
    );
  }
}

// POST: Buat pesanan baru dengan kalkulasi harga di server
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Silakan login terlebih dahulu untuk membuat pesanan." },
        { status: 401 }
      );
    }

    const rateCheck = checkRateLimit(`order:${user.id}`, 10, 5 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Terlalu banyak permintaan order dalam waktu singkat. Coba lagi dalam ${rateCheck.retryAfterSeconds} detik.`,
        },
        { status: 429 }
      );
    }

    const body = await parseJsonBody(request);
    if (!body) {
      return NextResponse.json({ error: "Format data pesanan tidak valid." }, { status: 400 });
    }
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data pesanan tidak valid." },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Hitung harga resmi secara ketat di SERVER
    let calculated;
    let serviceDetailObject;

    if (data.serviceType === "LEVEL") {
      calculated = calculateOrderPrice({
        serviceType: "LEVEL",
        levels: data.levels!,
      });
      serviceDetailObject = { levels: data.levels };
    } else {
      calculated = calculateOrderPrice({
        serviceType: "PRESTIGE",
        currentPrestige: data.currentPrestige!,
        targetPrestige: data.targetPrestige!,
      });
      serviceDetailObject = {
        currentPrestige: data.currentPrestige,
        targetPrestige: data.targetPrestige,
      };
    }

    // Generate kode unik order (#YGR-XXXXXX)
    let orderCode = generateOrderCode();
    let isCollision = await db.order.findUnique({ where: { code: orderCode } });
    while (isCollision) {
      orderCode = generateOrderCode();
      isCollision = await db.order.findUnique({ where: { code: orderCode } });
    }

    // Simpan ke database
    const newOrder = await db.order.create({
      data: {
        code: orderCode,
        userId: user.id,
        serviceType: data.serviceType,
        serviceDetail: JSON.stringify(serviceDetailObject),
        detailSummary: calculated.detailSummary,
        robloxUsername: data.robloxUsername,
        note: data.note || null,
        originalPrice: calculated.originalPrice,
        discount: calculated.discount,
        totalPrice: calculated.totalPrice,
        status: "PENDING",
      },
    });

    // Buat tautan WhatsApp resmi
    const whatsappUrl = generateWhatsAppLink({
      orderCode: newOrder.code,
      customerName: user.name,
      robloxUsername: newOrder.robloxUsername,
      serviceType: newOrder.serviceType as "LEVEL" | "PRESTIGE",
      detailSummary: newOrder.detailSummary,
      originalPrice: newOrder.originalPrice,
      discount: newOrder.discount,
      totalPrice: newOrder.totalPrice,
      note: newOrder.note,
    });

    return NextResponse.json({
      success: true,
      message: "Pesanan berhasil dibuat.",
      order: newOrder,
      whatsappUrl,
    });
  } catch (error: unknown) {
    console.error("[Orders POST Error]", error);
    return NextResponse.json(
      { error: "Gagal membuat pesanan. Silakan coba beberapa saat lagi." },
      { status: 500 }
    );
  }
}
