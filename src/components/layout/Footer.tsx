import Link from "next/link";
import { ShieldCheck, MessageCircle, Heart, Zap } from "lucide-react";

export default function Footer() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "628139170063";
  const waUrl = `https://wa.me/${waNumber.replace(/\D/g, "").replace(/^0/, "62")}`;

  return (
    <footer className="mt-auto border-t border-zinc-850 bg-[#06070a] text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-orange-600 p-0.5">
                <div className="w-full h-full bg-zinc-950 rounded-[6px] flex items-center justify-center">
                  <span className="text-sm font-black text-red-500">Y</span>
                </div>
              </div>
              <span className="text-lg font-black tracking-wider text-zinc-100">
                YGER<span className="text-red-500">JOKI</span>
              </span>
            </div>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Layanan joki game Roblox Attack on Titan: Revolution (AOTR) profesional. Cepat, aman tanpa cheat, harga terjangkau dengan diskon otomatis.
            </p>
            <div className="flex items-center gap-3 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" /> 100% Manual Play
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-orange-400 font-medium">
                <Zap className="w-4 h-4" /> Pengerjaan Cepat
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-red-400 transition">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/#layanan" className="hover:text-red-400 transition">
                  Daftar Layanan
                </Link>
              </li>
              <li>
                <Link href="/#cara-order" className="hover:text-red-400 transition">
                  Panduan Pemesanan
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-red-400 transition">
                  Pertanyaan Populer (FAQ)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & WA */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
              Kontak Resmi
            </h4>
            <p className="text-sm text-zinc-400">
              Punya pertanyaan atau ingin konsultasi joki akun AOTR?
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/30 transition text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp: 08139170063</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>
            © 2026 YgerJoki. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-center sm:text-right text-zinc-600">
            YgerJoki tidak berafiliasi dengan Roblox Corporation atau pengembang AOTR.
          </p>
        </div>
      </div>
    </footer>
  );
}
