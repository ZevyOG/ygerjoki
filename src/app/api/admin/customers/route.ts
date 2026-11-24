import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();

    const customers = await db.user.findMany({
      where: { role: "CUSTOMER" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        orders: {
          select: {
            id: true,
            code: true,
            serviceType: true,
            detailSummary: true,
            robloxUsername: true,
            totalPrice: true,
            status: true,
            createdAt: true,
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    // Format dengan agregasi total spent
    const formatted = customers.map((c) => {
      const totalSpent = c.orders
        .filter((o) => o.status === "SELESAI")
        .reduce((sum, o) => sum + o.totalPrice, 0);

      return {
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone,
        createdAt: c.createdAt,
        totalOrders: c.orders.length,
        totalSpent,
        orders: c.orders,
      };
    });

    return NextResponse.json({ customers: formatted });
  } catch (error: unknown) {
    if ((error as Error).message === "UNAUTHORIZED" || (error as Error).message === "FORBIDDEN") {
      return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
    }
    console.error("[Admin Customers GET Error]", error);
    return NextResponse.json({ error: "Gagal memuat data pelanggan." }, { status: 500 });
  }
}
