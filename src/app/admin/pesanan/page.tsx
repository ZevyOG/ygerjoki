"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  ShoppingBag,
  TrendingUp,
  Award,
  ChevronRight,
  Clock,
  RotateCw,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";
import { formatRupiah, formatDate } from "@/lib/utils";

interface AdminOrder {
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
  user: {
    name: string;
    email: string;
    phone: string | null;
  };
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [serviceFilter, setServiceFilter] = useState("ALL");

  const fetchOrders = useCallback((searchQuery: string, statusVal: string, serviceVal: string) => {
    setLoading(true);
    setError(null);
    const query = new URLSearchParams();
    if (statusVal !== "ALL") query.set("status", statusVal);
    if (serviceVal !== "ALL") query.set("serviceType", serviceVal);
    if (searchQuery.trim()) query.set("search", searchQuery.trim());

    fetch(`/api/admin/orders?${query.toString()}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Gagal memuat data pesanan.");
        return json;
      })
      .then((data) => setOrders(data.orders || []))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchOrders(search, statusFilter, serviceFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, serviceFilter, fetchOrders]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrders(search, statusFilter, serviceFilter);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <Clock className="w-3 h-3" />
            <span>Pending</span>
          </span>
        );
      case "DIPROSES":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30">
            <RotateCw className="w-3 h-3 animate-spin" />
            <span>Diproses</span>
          </span>
        );
      case "SELESAI":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <CheckCircle2 className="w-3 h-3" />
            <span>Selesai</span>
          </span>
        );
      case "DIBATALKAN":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-500/15 text-red-300 border border-red-500/30">
            <XCircle className="w-3 h-3" />
            <span>Batal</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-red-500">
          Operasional
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Kelola Seluruh Pesanan
        </h1>
        <p className="text-sm text-zinc-400">
          Cari, filter, buka detail, ubah status pengerjaan, dan beri catatan admin.
        </p>
      </div>

      {/* Bar Pencarian & Filter */}
      <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode order (#YGR-...), username Roblox, nama customer..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-red-500"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition"
          >
            Cari
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-zinc-850 text-xs">
          <div className="flex items-center gap-2 text-zinc-400">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-red-500"
          >
            <option value="ALL">Semua Status</option>
            <option value="PENDING">Menunggu (Pending)</option>
            <option value="DIPROSES">Sedang Diproses</option>
            <option value="SELESAI">Selesai</option>
            <option value="DIBATALKAN">Dibatalkan</option>
          </select>

          {/* Service Filter */}
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-red-500"
          >
            <option value="ALL">Semua Layanan</option>
            <option value="LEVEL">Joki Level</option>
            <option value="PRESTIGE">Joki Prestige</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 overflow-hidden shadow-xl">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-zinc-500 space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-red-500" />
            <p className="text-sm">Memuat daftar order...</p>
          </div>
        ) : error ? (
          <div className="p-6 text-center text-red-400 text-sm">{error}</div>
        ) : orders.length === 0 ? (
          <div className="py-16 text-center text-zinc-500 space-y-2">
            <ShoppingBag className="w-8 h-8 mx-auto text-zinc-600" />
            <p className="text-sm">Tidak ada pesanan yang sesuai filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-zinc-950/50 text-zinc-400 uppercase font-bold text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">Kode Order</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Layanan & Target</th>
                  <th className="py-3.5 px-4">Username Roblox</th>
                  <th className="py-3.5 px-4">Total Biaya</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Tanggal</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-850">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-850/40 transition">
                    <td className="py-3.5 px-4 font-black text-red-400">
                      {order.code}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-300">
                      <p className="font-semibold text-white">{order.user.name}</p>
                      <p className="text-[10px] text-zinc-500">{order.user.email}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 font-semibold text-zinc-200">
                        {order.serviceType === "LEVEL" ? (
                          <TrendingUp className="w-3.5 h-3.5 text-red-400" />
                        ) : (
                          <Award className="w-3.5 h-3.5 text-orange-400" />
                        )}
                        {order.detailSummary}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-emerald-400">
                      {order.robloxUsername}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white">
                      {formatRupiah(order.totalPrice)}
                    </td>
                    <td className="py-3.5 px-4">{getStatusBadge(order.status)}</td>
                    <td className="py-3.5 px-4 text-zinc-400">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/admin/pesanan/${encodeURIComponent(order.code)}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-red-600 text-zinc-300 hover:text-white transition font-semibold text-xs"
                      >
                        <span>Kelola</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
