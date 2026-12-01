"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Clock,
  RotateCw,
  CheckCircle2,
  DollarSign,
  Users,
  XCircle,
  ArrowRight,
  Loader2,
  TrendingUp,
  Award,
} from "lucide-react";
import { formatRupiah, formatDate } from "@/lib/utils";

interface StatsData {
  metrics: {
    totalOrders: number;
    pendingOrders: number;
    inProgressOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    totalRevenue: number;
    totalCustomers: number;
  };
  recentOrders: Array<{
    id: string;
    code: string;
    serviceType: "LEVEL" | "PRESTIGE";
    detailSummary: string;
    robloxUsername: string;
    totalPrice: number;
    status: "PENDING" | "DIPROSES" | "SELESAI" | "DIBATALKAN";
    createdAt: string;
    user: {
      name: string;
      email: string;
    };
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Gagal memuat statistik.");
        return json;
      })
      .then((resData) => setData(resData))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            Pending
          </span>
        );
      case "DIPROSES":
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30">
            Diproses
          </span>
        );
      case "SELESAI":
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            Selesai
          </span>
        );
      case "DIBATALKAN":
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/15 text-red-300 border border-red-500/30">
            Batal
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-zinc-500 space-y-3">
        <Loader2 className="w-8 h-8 animate-spin text-red-500" />
        <p className="text-sm">Memuat ringkasan data toko...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 rounded-2xl bg-red-950/40 border border-red-900/60 text-red-300 text-sm">
        {error}
      </div>
    );
  }

  const metrics = data?.metrics || {
    totalOrders: 0,
    pendingOrders: 0,
    inProgressOrders: 0,
    completedOrders: 0,
    cancelledOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-red-500">
          Ringkasan Toko
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Dashboard Administrator
        </h1>
        <p className="text-sm text-zinc-400">
          Statistik performa joki AOTR, antrean pesanan, dan pendapatan toko YgerJoki.
        </p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Omset */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Total Pendapatan (Selesai)
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-emerald-400">
            {formatRupiah(metrics.totalRevenue)}
          </p>
          <span className="text-[11px] text-zinc-500 block">
            Dari {metrics.completedOrders} order sukses
          </span>
        </div>

        {/* Menunggu Konfirmasi */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Menunggu Konfirmasi
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-300">
            {metrics.pendingOrders}
          </p>
          <span className="text-[11px] text-zinc-500 block">
            Perlu dicek di WhatsApp
          </span>
        </div>

        {/* Sedang Dikerjakan */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Sedang Dikerjakan
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-300 flex items-center justify-center">
              <RotateCw className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-blue-300">
            {metrics.inProgressOrders}
          </p>
          <span className="text-[11px] text-zinc-500 block">
            Joki sedang online
          </span>
        </div>

        {/* Total Order */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Total Seluruh Order
            </span>
            <div className="w-9 h-9 rounded-xl bg-red-600/15 text-red-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">
            {metrics.totalOrders}
          </p>
          <span className="text-[11px] text-zinc-500 block">
            Dari {metrics.totalCustomers} customer
          </span>
        </div>
      </div>

      {/* Status Breakdown Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-850 flex items-center justify-between text-xs">
          <span className="text-zinc-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Order Selesai
          </span>
          <strong className="text-emerald-400 font-bold">{metrics.completedOrders}</strong>
        </div>
        <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-850 flex items-center justify-between text-xs">
          <span className="text-zinc-400 flex items-center gap-2">
            <XCircle className="w-4 h-4 text-red-400" />
            Order Dibatalkan
          </span>
          <strong className="text-red-400 font-bold">{metrics.cancelledOrders}</strong>
        </div>
        <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-850 flex items-center justify-between text-xs">
          <span className="text-zinc-400 flex items-center gap-2">
            <Users className="w-4 h-4 text-orange-400" />
            Customer Terdaftar
          </span>
          <strong className="text-orange-400 font-bold">{metrics.totalCustomers}</strong>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white">Pesanan Terbaru</h3>
          <Link
            href="/admin/pesanan"
            className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1"
          >
            <span>Lihat Semua Pesanan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {data?.recentOrders && data.recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 text-zinc-400 uppercase font-bold text-[11px]">
                <tr>
                  <th className="py-3 px-3">Kode</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Layanan</th>
                  <th className="py-3 px-3">Username Roblox</th>
                  <th className="py-3 px-3">Total</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-850">
                {data.recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-850/50 transition">
                    <td className="py-3 px-3 font-black text-red-400">
                      {order.code}
                    </td>
                    <td className="py-3 px-3 text-zinc-300">
                      <p className="font-semibold text-white">{order.user.name}</p>
                      <p className="text-[10px] text-zinc-500">{order.user.email}</p>
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1 font-medium text-zinc-200">
                        {order.serviceType === "LEVEL" ? (
                          <TrendingUp className="w-3 h-3 text-red-400" />
                        ) : (
                          <Award className="w-3 h-3 text-orange-400" />
                        )}
                        {order.detailSummary}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-medium text-emerald-400">
                      {order.robloxUsername}
                    </td>
                    <td className="py-3 px-3 font-bold text-white">
                      {formatRupiah(order.totalPrice)}
                    </td>
                    <td className="py-3 px-3">{getStatusBadge(order.status)}</td>
                    <td className="py-3 px-3 text-right">
                      <Link
                        href={`/admin/pesanan/${encodeURIComponent(order.code)}`}
                        className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-red-600 text-zinc-300 hover:text-white transition font-semibold"
                      >
                        Kelola
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-zinc-500 text-center py-6">
            Belum ada pesanan yang masuk.
          </p>
        )}
      </div>
    </div>
  );
}
