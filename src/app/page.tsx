import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  ShieldCheck,
  Zap,
  TrendingUp,
  Award,
  ChevronRight,
  MessageCircle,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  Layers,
  ArrowRight,
  Lock,
} from "lucide-react";
import { PRICING_CONFIG } from "@/lib/pricing";
import { formatRupiah } from "@/lib/utils";

export default function HomePage() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "628139170063";
  const waUrl = `https://wa.me/${waNumber.replace(/\D/g, "").replace(/^0/, "62")}`;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
          {/* Background Radial Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-glow pointer-events-none" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-600/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto space-y-6">
              {/* Badge Promo */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/60 border border-red-500/40 text-red-300 text-xs sm:text-sm font-medium animate-pulse">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span>Promo Spesial: Diskon Rp2.000 tiap kelipatan 5 level!</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight sm:leading-tight">
                JOKI RESMI & CEPAT{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-400">
                  AOTR ROBLOX
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                Tingkatkan level karakter dan raih <strong className="text-white">Prestige 5</strong> di{" "}
                <em>Attack on Titan: Revolution</em> tanpa repot grinding. Dikerjakan manual oleh player berpengalaman, aman, dan harga transparan.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  href="/order"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-red-600 via-red-500 to-orange-500 hover:brightness-110 shadow-xl shadow-red-600/30 transition transform active:scale-95 flex items-center justify-center gap-2 text-base"
                >
                  <span>Mulai Order Sekarang</span>
                  <ChevronRight className="w-5 h-5" />
                </Link>

                <a
                  href="#layanan"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-zinc-300 bg-zinc-900/80 border border-zinc-800 hover:bg-zinc-850 hover:text-white transition flex items-center justify-center gap-2 text-base"
                >
                  <span>Lihat Daftar Harga</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-8 max-w-xl mx-auto text-left">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/50 border border-zinc-850">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div className="text-xs">
                    <p className="font-bold text-zinc-200">100% Manual</p>
                    <p className="text-zinc-500">Bebas script/cheat</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/50 border border-zinc-850">
                  <Zap className="w-5 h-5 text-orange-400 shrink-0" />
                  <div className="text-xs">
                    <p className="font-bold text-zinc-200">Proses Cepat</p>
                    <p className="text-zinc-500">Antrean rapi</p>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/50 border border-zinc-850">
                  <Lock className="w-5 h-5 text-blue-400 shrink-0" />
                  <div className="text-xs">
                    <p className="font-bold text-zinc-200">Akun Terjaga</p>
                    <p className="text-zinc-500">Tanpa simpan pass di DB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION LAYANAN & DAFTAR HARGA */}
        <section id="layanan" className="py-16 sm:py-24 border-t border-zinc-900 bg-zinc-950/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                Pilihan Layanan & Tarif
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Tarif Transparan & Terjangkau
              </h2>
              <p className="text-zinc-400 mt-3 text-sm sm:text-base">
                Hitungan harga otomatis di server. Tanpa biaya tersembunyi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Card Joki Level */}
              <div className="relative rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between hover:border-red-500/50 transition">
                <div className="space-y-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-950 text-red-400 text-xs font-semibold uppercase tracking-wider mb-2">
                        <TrendingUp className="w-3.5 h-3.5" /> Joki Leveling
                      </div>
                      <h3 className="text-2xl font-bold text-white">Joki Level AOTR</h3>
                      <p className="text-sm text-zinc-400 mt-1">
                        Naikkan level karaktermu dengan cepat untuk membuka skill, perk, dan slot gear terbaik.
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl sm:text-3xl font-black text-red-400">
                        Rp2.000
                      </span>
                      <span className="text-xs text-zinc-500 block">/ level</span>
                    </div>
                  </div>

                  {/* Aturan Promo Diskon */}
                  <div className="p-4 rounded-xl bg-red-950/30 border border-red-900/40 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-red-300">
                      <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>Aturan Promo Diskon Level</span>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      Order dengan total harga kelipatan <strong>Rp10.000</strong> (yaitu kelipatan <strong>5 level</strong>) otomatis mendapatkan potongan <strong>Rp2.000</strong>! (Berlaku 1x per order).
                    </p>
                    <div className="text-[11px] text-zinc-400 pt-1 space-y-1">
                      <p>• 5 Level: <span className="line-through text-zinc-500">Rp10.000</span> → <strong className="text-emerald-400">Rp8.000</strong></p>
                      <p>• 10 Level: <span className="line-through text-zinc-500">Rp20.000</span> → <strong className="text-emerald-400">Rp18.000</strong></p>
                      <p>• 15 Level: <span className="line-through text-zinc-500">Rp30.000</span> → <strong className="text-emerald-400">Rp28.000</strong></p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-sm text-zinc-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Bebas pilih jumlah level (minimal 1 level)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Exp & drop gold otomatis masuk ke akun Anda</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Pengerjaan raid & mission tercepat</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8">
                  <Link
                    href="/order?tab=level"
                    className="w-full py-3 rounded-xl font-bold text-center bg-red-600 hover:bg-red-500 text-white flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 transition active:scale-95"
                  >
                    <span>Order Joki Level</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Card Joki Prestige */}
              <div className="relative rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between hover:border-orange-500/50 transition">
                <div className="space-y-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-950 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-2">
                        <Award className="w-3.5 h-3.5" /> Joki Prestige
                      </div>
                      <h3 className="text-2xl font-bold text-white">Joki Prestige AOTR</h3>
                      <p className="text-sm text-zinc-400 mt-1">
                        Dapatkan buff damage, health, dan status elite dengan menaikkan tier Prestige hingga batas maksimal (Prestige 5).
                      </p>
                    </div>
                  </div>

                  {/* Daftar Tahap Prestige */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Tarif Per Tahap:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {PRICING_CONFIG.PRESTIGE.STAGES.map((stg) => (
                        <div
                          key={`${stg.from}-${stg.to}`}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-850"
                        >
                          <span className="font-medium text-zinc-300">
                            Prestige {stg.from} → {stg.to}
                          </span>
                          <span className="font-bold text-orange-400">
                            {formatRupiah(stg.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-sm text-zinc-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Bisa loncat tahap (misal 0 → 2 = Rp100.000, 1 → 4 = Rp222.000)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Semua reward reset prestige di-claim aman</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Prioritas pengerjaan oleh joki top rank</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8">
                  <Link
                    href="/order?tab=prestige"
                    className="w-full py-3 rounded-xl font-bold text-center bg-gradient-to-r from-orange-600 to-amber-600 hover:brightness-110 text-white flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20 transition active:scale-95"
                  >
                    <span>Order Joki Prestige</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION CARA ORDER */}
        <section id="cara-order" className="py-16 sm:py-24 border-t border-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                Langkah Mudah
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Cara Order di YgerJoki
              </h2>
              <p className="text-zinc-400 mt-3 text-sm sm:text-base">
                Hanya butuh 4 langkah praktis tanpa ribet untuk mulai joki.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Step 1 */}
              <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-3 relative group hover:border-red-500/40 transition">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/40 text-red-400 font-bold flex items-center justify-center text-lg">
                  1
                </div>
                <h4 className="text-lg font-bold text-white">Daftar & Masuk</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Buat akun YgerJoki dengan email aktif. Proses cepat dalam 30 detik.
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-3 relative group hover:border-red-500/40 transition">
                <div className="w-10 h-10 rounded-xl bg-orange-600/20 border border-orange-500/40 text-orange-400 font-bold flex items-center justify-center text-lg">
                  2
                </div>
                <h4 className="text-lg font-bold text-white">Tentukan Layanan</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Pilih Joki Level atau Joki Prestige, masukkan username Roblox dan catatan.
                </p>
              </div>

              {/* Step 3 */}
              <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-3 relative group hover:border-red-500/40 transition">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 font-bold flex items-center justify-center text-lg">
                  3
                </div>
                <h4 className="text-lg font-bold text-white">Pesan via WhatsApp</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Klik tombol kirim ke WhatsApp. Format pesanan sudah terisi otomatis dengan kode order unik.
                </p>
              </div>

              {/* Step 4 */}
              <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-3 relative group hover:border-red-500/40 transition">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-400 font-bold flex items-center justify-center text-lg">
                  4
                </div>
                <h4 className="text-lg font-bold text-white">Pantau Status</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Admin langsung memproses pesanan dan Anda bisa memantau status di menu "Pesanan Saya".
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION FAQ */}
        <section id="faq" className="py-16 sm:py-24 border-t border-zinc-900 bg-zinc-950/40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                FAQ
              </span>
              <h2 className="text-3xl font-extrabold text-white mt-2">
                Pertanyaan yang Sering Diajukan
              </h2>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <h4 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-red-500 shrink-0" />
                  Apakah akun Roblox saya aman selama proses joki?
                </h4>
                <p className="text-sm text-zinc-400 mt-2 pl-7 leading-relaxed">
                  Sangat aman. Kami tidak pernah meminta atau menyimpan kata sandi Roblox Anda di database website. Data login hanya dikirimkan langsung secara privat ke admin melalui WhatsApp resmi, dan dikerjakan 100% manual tanpa cheat atau inject yang membahayakan akun.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <h4 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-red-500 shrink-0" />
                  Bagaimana jika akun Roblox saya memiliki verifikasi 2 Langkah (2FA)?
                </h4>
                <p className="text-sm text-zinc-400 mt-2 pl-7 leading-relaxed">
                  Sangat disarankan tetap menyalakan 2FA. Saat joki hendak login, admin akan memberi tahu Anda lewat WhatsApp untuk meminta kode OTP login atau menyetujui prompt login.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <h4 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-red-500 shrink-0" />
                  Berapa lama estimasi pengerjaan joki?
                </h4>
                <p className="text-sm text-zinc-400 mt-2 pl-7 leading-relaxed">
                  Tergantung paket yang diambil. Untuk 5-20 level biasanya selesai dalam hitungan jam. Untuk prestige penuh (misal 0 ke 5) dikerjakan dalam 1-2 hari kerja secara intensif.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <h4 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-red-500 shrink-0" />
                  Bagaimana sistem diskon kelipatan 5 level bekerja?
                </h4>
                <p className="text-sm text-zinc-400 mt-2 pl-7 leading-relaxed">
                  Jika Anda memesan level dengan total harga kelipatan Rp10.000 (contoh 5 level = Rp10.000, 10 level = Rp20.000, 15 level = Rp30.000), sistem secara otomatis memotong harga Rp2.000 flat untuk order tersebut.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-16 border-t border-zinc-900 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Siap Taklukkan Titan dengan Level Maksimal?
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
              Pesan sekarang dan biarkan pro-player YgerJoki membawa karakter AOTR Anda ke puncak!
            </p>
            <div className="pt-2">
              <Link
                href="/order"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 hover:brightness-110 shadow-xl shadow-red-600/30 transition transform active:scale-95"
              >
                <span>Buat Pesanan Sekarang</span>
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
