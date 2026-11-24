"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  ShoppingBag,
  Clock,
  RotateCw,
  CheckCircle2,
  XCircle,
  ChevronRight,
  TrendingUp,
  Award,
  PlusCircle,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { formatRupiah, formatDate } from "@/lib/utils";

interface OrderItem {
  id: string;
  code: string;
  serviceType: "LEVEL" | "PRESTIGE";
  detailSummary: string;
  robloxUsername: string;
  originalPrice: number;
  discount: number;
  totalPrice: number;
  status: "PENDING" | "DIPROSES" | "SELESAI" | "DIBATALKAN";
  createdAt: string;
}

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data pesanan");
        return res.json();
      })
      .then((data) => setOrders(data.orders || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredOrders = orders.filter((order) => {
    if (activeFilter === "ALL") return true;
    return order.status === activeFilter;
  });

  const getStatusBadge = (status: OrderItem["status"]) => {
    switch (status) {
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <Clock className="w-3.5 h-3.5" />
            <span>Menunggu Konfirmasi</span>
          </span>
        );
      case "DIPROSES":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30">
            <RotateCw className="w-3.5 h-3.5 animate-spin" />
            <span>Sedang Diproses</span>
          </span>
        );
      case "SELESAI":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Selesai</span>
          </span>
        );
      case "DIBATALKAN":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-500/15 text-red-300 border border-red-500/30">
            <XCircle className="w-3.5 h-3.5" />
            <span>Dibatalkan</span>
          </span>
        );
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-red-500">
              Riwayat Transaksi
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Pesanan Saya
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Pantau status pengerjaan joki akun AOTR Anda.
            </p>
          </div>

          <Link
            href="/order"
            className="self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 to-orange-600 hover:brightness-110 shadow-lg shadow-red-600/20 transition active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Buat Order Baru</span>
          </Link>
        </div>

        {/* Filter Tab Status */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none text-xs sm:text-sm">
          {[
            { key: "ALL", label: "Semua Pesanan" },
            { key: "PENDING", label: "Menunggu" },
            { key: "DIPROSES", label: "Diproses" },
            { key: "SELESAI", label: "Selesai" },
            { key: "DIBATALKAN", label: "Dibatalkan" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-4 py-2 rounded-xl font-medium transition whitespace-nowrap border ${
                activeFilter === tab.key
                  ? "bg-zinc-800 text-white border-zinc-700 shadow-sm"
                  : "bg-zinc-950/60 text-zinc-400 border-zinc-850 hover:bg-zinc-900 hover:text-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content State */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-zinc-500 space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-red-500" />
            <p className="text-sm">Memuat daftar pesanan Anda...</p>
          </div>
        ) : error ? (
          <div className="p-6 rounded-2xl bg-red-950/40 border border-red-900/60 text-red-300 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-zinc-900/40 border border-zinc-850 p-8 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-zinc-850 flex items-center justify-center mx-auto text-zinc-500">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">Belum Ada Pesanan</h3>
              <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                {activeFilter === "ALL"
                  ? "Anda belum pernah membuat order joki. Buat pesanan pertama Anda sekarang!"
                  : "Tidak ada pesanan dengan status yang dipilih."}
              </p>
            </div>
            {activeFilter === "ALL" && (
              <div className="pt-2">
                <Link
                  href="/order"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-red-600 hover:bg-red-500 text-white transition"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Pesan Joki Sekarang</span>
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <Link
                key={order.id}
                href={`/pesanan/${encodeURIComponent(order.code)}`}
                className="block p-5 sm:p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 hover:border-red-500/40 hover:bg-zinc-850/60 transition group shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-base font-black text-red-400 group-hover:text-red-300 transition">
                        {order.code}
                      </span>
                      {getStatusBadge(order.status)}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                      <span className="flex items-center gap-1.5 font-medium text-zinc-300">
                        {order.serviceType === "LEVEL" ? (
                          <TrendingUp className="w-3.5 h-3.5 text-red-400" />
                        ) : (
                          <Award className="w-3.5 h-3.5 text-orange-400" />
                        )}
                        {order.detailSummary}
                      </span>
                      <span>•</span>
                      <span>Roblox: <strong className="text-zinc-200">{order.robloxUsername}</strong></span>
                      <span>•</span>
                      <span>{formatDate(order.createdAt)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
                    <div className="text-left sm:text-right">
                      <span className="text-xs text-zinc-500 block">Total Biaya</span>
                      <span className="text-lg font-black text-zinc-100">
                        {formatRupiah(order.totalPrice)}
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:bg-red-600 group-hover:text-white transition">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
