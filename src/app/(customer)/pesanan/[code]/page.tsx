"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  ArrowLeft,
  Clock,
  RotateCw,
  CheckCircle2,
  XCircle,
  MessageCircle,
  TrendingUp,
  Award,
  Loader2,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { formatRupiah, formatDate } from "@/lib/utils";

interface OrderDetail {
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
    name: string;
    email: string;
    phone: string | null;
  };
}

function OrderDetailContent() {
  const params = useParams();
  const rawCode = (params?.code as string) || "";

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!rawCode) return;
    fetch(`/api/orders/${encodeURIComponent(rawCode)}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || "Pesanan tidak ditemukan atau Anda tidak memiliki akses.");
        }
        return json;
      })
      .then((data) => {
        setOrder(data.order);
        setWhatsappUrl(data.whatsappUrl);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [rawCode]);

  const copyOrderCode = () => {
    if (order?.code && navigator?.clipboard) {
      navigator.clipboard.writeText(order.code).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getStatusBadge = (status: OrderDetail["status"]) => {
    switch (status) {
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <Clock className="w-3.5 h-3.5" />
            <span>Menunggu Konfirmasi Admin</span>
          </span>
        );
      case "DIPROSES":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30">
            <RotateCw className="w-3.5 h-3.5 animate-spin" />
            <span>Sedang Dikerjakan</span>
          </span>
        );
      case "SELESAI":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Pesanan Selesai</span>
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

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-zinc-500 space-y-3">
        <Loader2 className="w-8 h-8 animate-spin text-red-500" />
        <p className="text-sm">Memuat detail pesanan...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="p-6 rounded-2xl bg-red-950/40 border border-red-900/60 text-red-300 text-sm flex items-center justify-center gap-3 max-w-md mx-auto">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span>{error || "Pesanan tidak ditemukan."}</span>
        </div>
        <Link
          href="/pesanan"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Pesanan Saya</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/pesanan"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Pesanan Saya</span>
        </Link>

        <button
          onClick={copyOrderCode}
          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Salin Kode</span>
            </>
          )}
        </button>
      </div>

      {/* Invoice Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block">
              Kode Pesanan
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-red-500 tracking-tight mt-0.5">
              {order.code}
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Dibuat pada {formatDate(order.createdAt)}
            </p>
          </div>

          <div>{getStatusBadge(order.status)}</div>
        </div>

        {/* Catatan Admin jika ada */}
        {order.adminNote && (
          <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-800/60 text-blue-200 text-xs sm:text-sm space-y-1">
            <strong className="text-blue-300 block font-semibold">Pesan dari Admin:</strong>
            <p className="leading-relaxed">{order.adminNote}</p>
          </div>
        )}

        {/* Rincian Layanan & Akun */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Informasi Layanan
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
              <span className="text-xs text-zinc-500">Layanan</span>
              <p className="font-bold text-white flex items-center gap-2 text-sm">
                {order.serviceType === "LEVEL" ? (
                  <TrendingUp className="w-4 h-4 text-red-400" />
                ) : (
                  <Award className="w-4 h-4 text-orange-400" />
                )}
                {order.serviceType === "LEVEL" ? "Joki Level" : "Joki Prestige"}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
              <span className="text-xs text-zinc-500">Target Pengerjaan</span>
              <p className="font-bold text-white text-sm">{order.detailSummary}</p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
              <span className="text-xs text-zinc-500">Username Roblox</span>
              <p className="font-bold text-emerald-400 text-sm">{order.robloxUsername}</p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
              <span className="text-xs text-zinc-500">Nama Pemesan</span>
              <p className="font-bold text-white text-sm">{order.user.name}</p>
            </div>
          </div>

          {order.note && (
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 space-y-1">
              <span className="text-xs text-zinc-500">Catatan dari Anda</span>
              <p className="text-sm text-zinc-300">{order.note}</p>
            </div>
          )}
        </div>

        {/* Rincian Pembayaran */}
        <div className="space-y-3 pt-4 border-t border-zinc-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Rincian Biaya
          </h3>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-zinc-400">
              <span>Harga Layanan</span>
              <span className={order.discount > 0 ? "line-through text-zinc-500" : "text-white"}>
                {formatRupiah(order.originalPrice)}
              </span>
            </div>

            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-400 font-medium">
                <span>Potongan Promo Kelipatan 5 Level</span>
                <span>-{formatRupiah(order.discount)}</span>
              </div>
            )}

            <div className="pt-3 border-t border-zinc-850 flex items-center justify-between">
              <span className="text-base font-bold text-white">Total Akhir</span>
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
                {formatRupiah(order.totalPrice)}
              </span>
            </div>
          </div>
        </div>

        {/* Tombol Kontak WhatsApp */}
        <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row gap-3">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center gap-2 text-sm shadow-lg shadow-emerald-600/30 transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat Admin WhatsApp Mengenai Pesanan Ini</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function OrderDetailPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <Suspense fallback={<div className="text-zinc-500 text-sm">Memuat halaman pesanan...</div>}>
          <OrderDetailContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
