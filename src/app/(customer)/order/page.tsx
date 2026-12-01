"use client";

import { useState, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  TrendingUp,
  Award,
  Sparkles,
  ShieldAlert,
  Loader2,
  CheckCircle2,
  Plus,
  Minus,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import {
  PRICING_CONFIG,
  calculateLevelPrice,
  calculatePrestigePrice,
} from "@/lib/pricing";
import { formatRupiah } from "@/lib/utils";

function OrderForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") === "prestige" ? "PRESTIGE" : "LEVEL";

  const [serviceType, setServiceType] = useState<"LEVEL" | "PRESTIGE">(initialTab);
  const [levels, setLevels] = useState<number>(10);
  const [currentPrestige, setCurrentPrestige] = useState<number>(0);
  const [targetPrestige, setTargetPrestige] = useState<number>(1);
  const [robloxUsername, setRobloxUsername] = useState("");
  const [note, setNote] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successOrder, setSuccessOrder] = useState<{
    code: string;
    whatsappUrl: string;
    totalPrice: number;
    detailSummary: string;
  } | null>(null);

  // Kalkulasi Preview di Client
  const levelCalculation = useMemo(() => {
    try {
      return calculateLevelPrice(Math.max(1, levels));
    } catch {
      return null;
    }
  }, [levels]);

  const prestigeCalculation = useMemo(() => {
    try {
      if (targetPrestige > currentPrestige) {
        return calculatePrestigePrice(currentPrestige, targetPrestige);
      }
      return null;
    } catch {
      return null;
    }
  }, [currentPrestige, targetPrestige]);

  const activeCalculation = serviceType === "LEVEL" ? levelCalculation : prestigeCalculation;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const payload: Record<string, unknown> = {
        serviceType,
        robloxUsername: robloxUsername.trim(),
        note: note.trim() || undefined,
      };

      if (serviceType === "LEVEL") {
        payload.levels = levels;
      } else {
        payload.currentPrestige = currentPrestige;
        payload.targetPrestige = targetPrestige;
      }

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Gagal membuat pesanan.");
        setLoading(false);
        return;
      }

      // Order berhasil dibuat di database
      setSuccessOrder({
        code: data.order.code,
        whatsappUrl: data.whatsappUrl,
        totalPrice: data.order.totalPrice,
        detailSummary: data.order.detailSummary,
      });

      // Otomatis buka WhatsApp di tab baru
      if (typeof window !== "undefined") {
        window.open(data.whatsappUrl, "_blank");
      }
    } catch {
      setError("Terjadi gangguan jaringan saat membuat pesanan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Modal Sukses Order */}
      {successOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-white">Pesanan Tersimpan!</h3>
              <p className="text-sm text-zinc-400">
                Kode Pesanan Anda:{" "}
                <strong className="text-red-400 text-base">{successOrder.code}</strong>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Layanan</span>
                <span className="text-white font-medium">{successOrder.detailSummary}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Total Biaya</span>
                <span className="text-emerald-400 font-bold">{formatRupiah(successOrder.totalPrice)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Status</span>
                <span className="px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-300">
                  PENDING (Menunggu Konfirmasi)
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-xs text-emerald-200 leading-relaxed">
              <p className="font-semibold mb-1">Langkah Selanjutnya:</p>
              Jika tab WhatsApp belum terbuka otomatis, klik tombol di bawah untuk melanjutkan chat ke admin dan mengirim data login game dengan aman.
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={successOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center gap-2 text-sm shadow-lg shadow-emerald-600/30 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Buka WhatsApp Sekarang</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => router.push("/pesanan")}
                className="py-3 px-5 rounded-xl font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 hover:text-white transition text-sm"
              >
                Lihat Pesanan Saya
              </button>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-sm flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* TAB SELECTION: LEVEL vs PRESTIGE */}
        <div className="grid grid-cols-2 gap-3 p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800">
          <button
            type="button"
            onClick={() => setServiceType("LEVEL")}
            className={`flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm transition ${
              serviceType === "LEVEL"
                ? "bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-600/30"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Joki Level</span>
          </button>
          <button
            type="button"
            onClick={() => setServiceType("PRESTIGE")}
            className={`flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm transition ${
              serviceType === "PRESTIGE"
                ? "bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-lg shadow-orange-600/30"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Joki Prestige</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* KOLOM KIRI: KONFIGURASI LAYANAN & FORM */}
          <div className="lg:col-span-2 space-y-6">
            {/* LAYANAN LEVEL */}
            {serviceType === "LEVEL" && (
              <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-red-500" />
                    Jumlah Level yang Ingin Dijoki
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Tarif: <strong>Rp2.000 / level</strong>. Minimal 1 level.
                  </p>
                </div>

                {/* Input Angka dengan Tombol +/- */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLevels((prev) => Math.max(1, prev - 1))}
                    className="w-12 h-12 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center justify-center text-lg font-bold transition active:scale-95 border border-zinc-700"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <div className="flex-1 relative">
                    <input
                      type="number"
                      min={1}
                      max={PRICING_CONFIG.LEVEL.MAX_LEVELS}
                      value={levels}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        setLevels(
                          isNaN(val)
                            ? 1
                            : Math.min(PRICING_CONFIG.LEVEL.MAX_LEVELS, Math.max(1, val))
                        );
                      }}
                      className="w-full text-center py-3 text-2xl font-black text-white bg-zinc-950 border border-zinc-800 rounded-xl focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-zinc-500 uppercase">
                      Level
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setLevels((prev) => Math.min(PRICING_CONFIG.LEVEL.MAX_LEVELS, prev + 1))
                    }
                    className="w-12 h-12 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center justify-center text-lg font-bold transition active:scale-95 border border-zinc-700"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                {/* Quick-Pick Level Buttons */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
                    Pilihan Cepat (Quick Pick):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PRICING_CONFIG.LEVEL.QUICK_PICKS.map((quickVal) => (
                      <button
                        key={quickVal}
                        type="button"
                        onClick={() => setLevels(quickVal)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition border ${
                          levels === quickVal
                            ? "bg-red-600 border-red-500 text-white shadow-md shadow-red-600/30"
                            : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                        }`}
                      >
                        +{quickVal} Level
                      </button>
                    ))}
                  </div>
                </div>

                {/* Petunjuk Diskon Promo */}
                <div className="p-4 rounded-xl bg-red-950/30 border border-red-900/50 flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-zinc-300 leading-relaxed">
                    <strong className="text-red-300">Tips Promo:</strong> Order kelipatan 5 level (Rp10.000, Rp20.000, Rp30.000, dst) otomatis dapat potongan <strong className="text-emerald-400">Rp2.000</strong>!
                  </div>
                </div>
              </div>
            )}

            {/* LAYANAN PRESTIGE */}
            {serviceType === "PRESTIGE" && (
              <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-orange-500" />
                    Tahap Joki Prestige
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Pilih prestige Anda saat ini dan prestige tujuan (maksimal Prestige 5).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Prestige Saat Ini */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                      Prestige Saat Ini
                    </label>
                    <select
                      value={currentPrestige}
                      onChange={(e) => {
                        const curr = parseInt(e.target.value, 10);
                        setCurrentPrestige(curr);
                        if (targetPrestige <= curr) {
                          setTargetPrestige(curr + 1);
                        }
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white font-semibold focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-sm"
                    >
                      {[0, 1, 2, 3, 4].map((p) => (
                        <option key={p} value={p}>
                          Prestige {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Prestige Tujuan */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                      Prestige Tujuan
                    </label>
                    <select
                      value={targetPrestige}
                      onChange={(e) => setTargetPrestige(parseInt(e.target.value, 10))}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white font-semibold focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-sm"
                    >
                      {[1, 2, 3, 4, 5]
                        .filter((p) => p > currentPrestige)
                        .map((p) => (
                          <option key={p} value={p}>
                            Prestige {p}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                {/* Rincian Tahap Prestige yang Dipilih */}
                {prestigeCalculation && (
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
                      Rincian Tahap yang Akan Dikerjakan:
                    </span>
                    <div className="space-y-1.5">
                      {prestigeCalculation.breakdown.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-850 text-xs"
                        >
                          <span className="text-zinc-300 font-medium">{item.label}</span>
                          <span className="text-orange-400 font-bold">
                            {formatRupiah(item.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* DATA AKUN ROBLOX & CATATAN */}
            <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-4">
              <h3 className="text-base font-bold text-white">Data Akun & Catatan</h3>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                  Username Roblox <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={robloxUsername}
                  onChange={(e) => setRobloxUsername(e.target.value)}
                  placeholder="Contoh: ErenYeager_01"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm"
                />
                <span className="text-[11px] text-zinc-500">
                  Hanya username Roblox (bukan display name).
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                  Catatan Khusus <span className="text-zinc-500 text-[11px] font-normal">(Opsional)</span>
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Contoh: Tolong simpan semua spin yang didapat, fokus raid Shiganshina"
                  className="w-full px-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm"
                />
              </div>

              {/* Banner Keamanan Password Roblox */}
              <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/50 flex items-start gap-3 text-xs text-amber-200">
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong className="text-amber-300 block mb-0.5">Keamanan Akun Roblox:</strong>
                  Demi menjaga privasi Anda, kami <strong>TIDAK PERNAH</strong> meminta atau menyimpan password Roblox di website ini. Data login dikirimkan secara langsung dan aman kepada admin via WhatsApp saat pesanan diproses.
                </div>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: RINGKASAN BIAYA & SUBMIT */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-3">
                Ringkasan Pesanan
              </h3>

              {activeCalculation ? (
                <div className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-zinc-400">
                      <span>Layanan</span>
                      <span className="font-semibold text-white">
                        {serviceType === "LEVEL" ? "Joki Level" : "Joki Prestige"}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Target</span>
                      <span className="font-semibold text-white">
                        {activeCalculation.detailSummary}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-400 pt-2 border-t border-zinc-850">
                      <span>Harga Asli</span>
                      <span className={activeCalculation.discount > 0 ? "line-through text-zinc-500" : "text-white font-medium"}>
                        {formatRupiah(activeCalculation.originalPrice)}
                      </span>
                    </div>
                    {activeCalculation.discount > 0 && (
                      <div className="flex justify-between text-emerald-400 font-semibold">
                        <span>Potongan Promo</span>
                        <span>-{formatRupiah(activeCalculation.discount)}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex items-baseline justify-between">
                    <span className="text-sm font-bold text-zinc-300">Total Biaya</span>
                    <div className="text-right">
                      <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
                        {formatRupiah(activeCalculation.totalPrice)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-zinc-500 text-center py-4">
                  Pilih target layanan terlebih dahulu
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !activeCalculation}
                className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:brightness-110 shadow-lg shadow-emerald-600/30 transition flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Membuat Order...</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5" />
                    <span>Pesan via WhatsApp</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-zinc-500 text-center leading-relaxed">
                Pesanan akan otomatis disimpan dengan status PENDING dan langsung dialihkan ke WhatsApp Admin.
              </p>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}

export default function OrderPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8 text-center sm:text-left space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-red-500">
            Form Pemesanan
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            Order Joki AOTR
          </h1>
          <p className="text-sm text-zinc-400">
            Pilih layanan, sesuaikan target Anda, dan kirim order otomatis ke admin melalui WhatsApp.
          </p>
        </div>

        <Suspense fallback={<div className="text-zinc-500 text-sm">Memuat formulir order...</div>}>
          <OrderForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
