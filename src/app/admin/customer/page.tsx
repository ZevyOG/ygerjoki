"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Loader2,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
} from "lucide-react";
import { formatRupiah, formatDate } from "@/lib/utils";

interface CustomerData {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  createdAt: string;
  totalOrders: number;
  totalSpent: number;
  orders: Array<{
    id: string;
    code: string;
    serviceType: "LEVEL" | "PRESTIGE";
    detailSummary: string;
    robloxUsername: string;
    totalPrice: number;
    status: string;
    createdAt: string;
  }>;
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<CustomerData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/customers")
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Gagal memuat data pelanggan.");
        return json;
      })
      .then((data) => setCustomers(data.customers || []))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredCustomers = customers.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      (c.phone && c.phone.includes(q))
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-red-500">
          Database Pengguna
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Data Pelanggan
        </h1>
        <p className="text-sm text-zinc-400">
          Daftar seluruh customer terdaftar, total transaksi sukses, dan riwayat pesanan.
        </p>
      </div>

      {/* Search Input */}
      <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari pelanggan berdasarkan nama, email, atau nomor WhatsApp..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-red-500"
          />
        </div>
      </div>

      {/* Customer List Card */}
      <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 overflow-hidden shadow-xl">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-zinc-500 space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-red-500" />
            <p className="text-sm">Memuat data pelanggan...</p>
          </div>
        ) : error ? (
          <div className="p-6 text-center text-red-400 text-sm">{error}</div>
        ) : filteredCustomers.length === 0 ? (
          <div className="py-16 text-center text-zinc-500 space-y-2">
            <Users className="w-8 h-8 mx-auto text-zinc-600" />
            <p className="text-sm">Tidak ada pelanggan yang ditemukan.</p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-850">
            {filteredCustomers.map((cust) => {
              const isExpanded = expandedId === cust.id;

              return (
                <div key={cust.id} className="transition hover:bg-zinc-850/20">
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : cust.id)}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <h4 className="text-base font-bold text-white">{cust.name}</h4>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-medium">
                          {cust.totalOrders} Pesanan
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                        <span className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{cust.email}</span>
                        </span>
                        {cust.phone && (
                          <span className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-zinc-500" />
                            <span>{cust.phone}</span>
                          </span>
                        )}
                        <span>Bergabung {formatDate(cust.createdAt)}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-850">
                      <div className="text-left sm:text-right">
                        <span className="text-[11px] text-zinc-500 block">
                          Total Belanja Selesai
                        </span>
                        <span className="text-base font-black text-emerald-400">
                          {formatRupiah(cust.totalSpent)}
                        </span>
                      </div>

                      <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Riwayat Order Expandable */}
                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 bg-zinc-950/60 border-t border-zinc-850/60 space-y-3">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                        Riwayat Pesanan ({cust.orders.length})
                      </h5>

                      {cust.orders.length === 0 ? (
                        <p className="text-xs text-zinc-500">Customer ini belum membuat pesanan.</p>
                      ) : (
                        <div className="space-y-2">
                          {cust.orders.map((o) => (
                            <div
                              key={o.id}
                              className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                            >
                              <div className="flex items-center gap-3">
                                <span className="font-black text-red-400">{o.code}</span>
                                <span className="font-medium text-zinc-200">
                                  {o.detailSummary}
                                </span>
                                <span className="text-zinc-500">
                                  Roblox: <strong className="text-emerald-400">{o.robloxUsername}</strong>
                                </span>
                              </div>

                              <div className="flex items-center justify-between sm:justify-end gap-4">
                                <span className="font-bold text-white">
                                  {formatRupiah(o.totalPrice)}
                                </span>
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-zinc-800 text-zinc-300">
                                  {o.status}
                                </span>
                                <Link
                                  href={`/admin/pesanan/${encodeURIComponent(o.code)}`}
                                  className="text-red-400 hover:text-red-300 font-semibold"
                                >
                                  Kelola
                                </Link>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
