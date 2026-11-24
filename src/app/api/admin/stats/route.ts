import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();

    const [
      totalOrders,
      pendingOrders,
      inProgressOrders,
      completedOrders,
      cancelledOrders,
      completedOrdersData,
      recentOrders,
      totalCustomers,
    ] = await Promise.all([
      db.order.count(),
      db.order.count({ where: { status: "PENDING" } }),
      db.order.count({ where: { status: "DIPROSES" } }),
      db.order.count({ where: { status: "SELESAI" } }),
      db.order.count({ where: { status: "DIBATALKAN" } }),
      db.order.findMany({
        where: { status: "SELESAI" },
        select: { totalPrice: true },
      }),
      db.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: { name: true, email: true },
          },
        },
      }),
      db.user.count({ where: { role: "CUSTOMER" } }),
    ]);

    // Hitung total pendapatan dari order yang SELESAI
    const totalRevenue = completedOrdersData.reduce(
      (acc, curr) => acc + curr.totalPrice,
      0
    );

    return NextResponse.json({
      metrics: {
        totalOrders,
        pendingOrders,
        inProgressOrders,
        completedOrders,
        cancelledOrders,
        totalRevenue,
        totalCustomers,
      },
      recentOrders,
    });
  } catch (error: unknown) {
    if ((error as Error).message === "UNAUTHORIZED" || (error as Error).message === "FORBIDDEN") {
      return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });
    }
    console.error("[Admin Stats Error]", error);
    return NextResponse.json({ error: "Gagal memuat statistik." }, { status: 500 });
  }
}
