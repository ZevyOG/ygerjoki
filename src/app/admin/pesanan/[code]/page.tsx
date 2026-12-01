"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Save,
  MessageCircle,
  User,
  ExternalLink,
  Loader2,
  TrendingUp,
  Award,
  AlertCircle,
} from "lucide-react";
import { formatRupiah, formatDate } from "@/lib/utils";

interface OrderDetailAdmin {
  id: string;
  code: string;
  serviceType: "LEVEL" | "PRESTIGE";
  detailSummary: string;
  robloxUsername: string;
  note: string | null;
  adminNote: string | null;
  originalPrice: number;
  discount: number;
  totalPrice: number;
  status: "PENDING" | "DIPROSES" | "SELESAI" | "DIBATALKAN";
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
  };
}

function AdminOrderDetailContent() {
  const params = useParams();
  const rawCode = (params?.code as string) || "";

  const [order, setOrder] = useState<OrderDetailAdmin | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form edit status
  const [newStatus, setNewStatus] = useState<string>("PENDING");
  const [newAdminNote, setNewAdminNote] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!rawCode) return;
    fetch(`/api/admin/orders/${encodeURIComponent(rawCode)}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Pesanan tidak ditemukan.");
        return json;
      })
      .then((data) => {
        setOrder(data.order);
        setNewStatus(data.order.status);
        setNewAdminNote(data.order.adminNote || "");
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [rawCode]);

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(null);
    setError(null);

    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(rawCode)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: newStatus,
          adminNote: newAdminNote.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memperbarui pesanan.");
      } else {
        setSaveSuccess(`Berhasil! Status pesanan kini: ${newStatus}`);
        setOrder((prev) =>
          prev ? { ...prev, status: newStatus as OrderDetailAdmin["status"], adminNote: newAdminNote } : null
        );
      }
    } catch {
      setError("Terjadi kesalahan jaringan saat menyimpan status.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-zinc-500 space-y-3">
        <Loader2 className="w-8 h-8 animate-spin text-red-500" />
        <p className="text-sm">Memuat detail pesanan admin...</p>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="py-16 text-center space-y-4">
        <div className="p-4 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-sm max-w-md mx-auto">
          {error}
        </div>
        <Link
          href="/admin/pesanan"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Kelola Pesanan</span>
        </Link>
      </div>
    );
  }

  if (!order) return null;

  const customerWaNumber = order.user.phone
    ? order.user.phone.replace(/\D/g, "").replace(/^0/, "62")
    : null;

  const waAdminMessage = `Halo ${order.user.name}, ini dari Admin YgerJoki terkait pesanan Anda ${order.code} (${order.detailSummary}).`;
  const customerWaUrl = customerWaNumber
    ? `https://wa.me/${customerWaNumber}?text=${encodeURIComponent(waAdminMessage)}`
    : null;

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <Link
          href="/admin/pesanan"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Kelola Pesanan</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block">
            Kelola Pesanan
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-red-500 tracking-tight mt-0.5">
            {order.code}
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Dibuat pada {formatDate(order.createdAt)} • Terakhir diubah {formatDate(order.updatedAt)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KOLOM KIRI: DETAIL ORDER & CUSTOMER */}
        <div className="lg:col-span-2 space-y-6">
          {/* Data Layanan */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Rincian Layanan & Game
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
                <span className="text-zinc-500">Layanan</span>
                <p className="font-bold text-white text-sm flex items-center gap-1.5">
                  {order.serviceType === "LEVEL" ? (
                    <TrendingUp className="w-4 h-4 text-red-400" />
                  ) : (
                    <Award className="w-4 h-4 text-orange-400" />
                  )}
                  {order.serviceType === "LEVEL" ? "Joki Level" : "Joki Prestige"}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
                <span className="text-zinc-500">Target Pengerjaan</span>
                <p className="font-bold text-white text-sm">{order.detailSummary}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
                <span className="text-zinc-500">Username Roblox</span>
                <p className="font-bold text-emerald-400 text-sm">{order.robloxUsername}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
                <span className="text-zinc-500">Total Biaya</span>
                <p className="font-black text-white text-sm">{formatRupiah(order.totalPrice)}</p>
              </div>
            </div>

            {order.note && (
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1 text-xs">
                <span className="text-zinc-500">Catatan dari Customer:</span>
                <p className="text-zinc-200">{order.note}</p>
              </div>
            )}
          </div>

          {/* Data Customer */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4 text-orange-400" />
              Data Customer
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
                <span className="text-zinc-500">Nama Customer</span>
                <p className="font-bold text-white text-sm">{order.user.name}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
                <span className="text-zinc-500">Email</span>
                <p className="font-bold text-white text-sm truncate">{order.user.email}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
                <span className="text-zinc-500">WhatsApp</span>
                <p className="font-bold text-white text-sm">
                  {order.user.phone || "-"}
                </p>
              </div>
            </div>

            {customerWaUrl && (
              <div className="pt-2">
                <a
                  href={customerWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/30 transition"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Kirim Pesan WhatsApp ke Customer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* KOLOM KANAN: KONTROL STATUS & ADMIN NOTE */}
        <div className="lg:col-span-1">
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl space-y-6">
            <h3 className="text-base font-bold text-white border-b border-zinc-800 pb-3">
              Kontrol Status Pesanan
            </h3>

            {saveSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{saveSuccess}</span>
              </div>
            )}

            {error && (
              <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleUpdateStatus} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                  Pilih Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white font-semibold text-sm focus:outline-none focus:border-red-500"
                >
                  <option value="PENDING">PENDING (Menunggu Konfirmasi)</option>
                  <option value="DIPROSES">DIPROSES (Sedang Dikerjakan)</option>
                  <option value="SELESAI">SELESAI (Pengerjaan Tuntas)</option>
                  <option value="DIBATALKAN">DIBATALKAN</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                  Catatan Admin untuk Customer
                </label>
                <textarea
                  rows={4}
                  value={newAdminNote}
                  onChange={(e) => setNewAdminNote(e.target.value)}
                  placeholder="Contoh: Akun sedang dimainkan. Harap jangan login Roblox sampai status menjadi Selesai."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-red-500"
                />
                <span className="text-[11px] text-zinc-500">
                  Catatan ini dapat dibaca oleh customer pada halaman detail pesanan mereka.
                </span>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-red-600 to-orange-600 hover:brightness-110 shadow-lg shadow-red-600/30 transition text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>Simpan Perubahan</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminOrderDetailPage() {
  return (
    <Suspense fallback={<div className="text-zinc-500 text-sm">Memuat halaman admin pesanan...</div>}>
      <AdminOrderDetailContent />
    </Suspense>
  );
}
