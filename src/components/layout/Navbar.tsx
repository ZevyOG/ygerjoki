"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  User,
  LogOut,
  ShoppingBag,
  PlusCircle,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";

interface UserSession {
  id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
}

function NavbarContent() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.push("/");
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  // Sembunyikan navbar di admin panel karena admin punya layout sidebar sendiri
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-[#090a0f]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 p-0.5 shadow-lg shadow-red-500/20 group-hover:shadow-red-500/40 transition">
              <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
                <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
                  Y
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-wider text-zinc-100 group-hover:text-red-400 transition">
                YGER<span className="text-red-500">JOKI</span>
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
                Roblox AOTR Service
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link
              href="/"
              className={`transition hover:text-red-400 ${
                pathname === "/" ? "text-red-400 font-semibold" : "text-zinc-300"
              }`}
            >
              Beranda
            </Link>
            <Link
              href="/#layanan"
              className="text-zinc-300 hover:text-red-400 transition"
            >
              Layanan & Harga
            </Link>
            <Link
              href="/#cara-order"
              className="text-zinc-300 hover:text-red-400 transition"
            >
              Cara Order
            </Link>
            <Link
              href="/#faq"
              className="text-zinc-300 hover:text-red-400 transition"
            >
              FAQ
            </Link>
          </nav>

          {/* Desktop Auth / CTA */}
          <div className="hidden md:flex items-center gap-4">
            {loading ? (
              <div className="h-9 w-24 bg-zinc-800/60 rounded-lg animate-pulse" />
            ) : user ? (
              <div className="flex items-center gap-3">
                {user.role === "ADMIN" ? (
                  <Link
                    href="/admin"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm bg-red-600/15 border border-red-500/40 text-red-300 hover:bg-red-600/25 transition"
                  >
                    <LayoutDashboard className="w-4 h-4 text-red-400" />
                    <span>Panel Admin</span>
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/order"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-red-600 to-orange-600 text-white hover:brightness-110 shadow-lg shadow-red-600/20 transition active:scale-95"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Order Baru</span>
                    </Link>
                    <Link
                      href="/pesanan"
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm border transition ${
                        pathname.startsWith("/pesanan")
                          ? "bg-zinc-800 border-zinc-700 text-white"
                          : "border-zinc-800 text-zinc-300 hover:bg-zinc-850 hover:text-white"
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4 text-orange-400" />
                      <span>Pesanan Saya</span>
                    </Link>
                    <Link
                      href="/profil"
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm border transition ${
                        pathname === "/profil"
                          ? "bg-zinc-800 border-zinc-700 text-white"
                          : "border-zinc-800 text-zinc-300 hover:bg-zinc-850 hover:text-white"
                      }`}
                      title={user.name}
                    >
                      <User className="w-4 h-4 text-zinc-400" />
                      <span className="max-w-[100px] truncate">{user.name.split(" ")[0]}</span>
                    </Link>
                  </>
                )}

                <button
                  onClick={handleLogout}
                  className="p-2 rounded-xl border border-zinc-800 text-zinc-400 hover:text-red-400 hover:border-red-900/50 hover:bg-red-950/20 transition"
                  title="Keluar"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-xl transition"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-orange-600 rounded-xl hover:brightness-110 shadow-lg shadow-red-600/20 transition active:scale-95 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Daftar</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-zinc-400 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-zinc-800 bg-zinc-950/98 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-850 hover:text-white"
            >
              Beranda
            </Link>
            <Link
              href="/#layanan"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-850 hover:text-white"
            >
              Layanan & Harga
            </Link>
            <Link
              href="/#cara-order"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-850 hover:text-white"
            >
              Cara Order
            </Link>
            <Link
              href="/#faq"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-850 hover:text-white"
            >
              FAQ
            </Link>
          </div>

          <div className="pt-3 border-t border-zinc-850">
            {user ? (
              <div className="space-y-2">
                <div className="px-3 py-1.5 text-xs text-zinc-400">
                  Login sebagai: <strong className="text-zinc-200">{user.name}</strong> ({user.role})
                </div>
                {user.role === "ADMIN" ? (
                  <Link
                    href="/admin"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm bg-red-600/20 text-red-300 border border-red-500/40"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Panel Dashboard Admin</span>
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/order"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-red-600 to-orange-600 text-white"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Buat Order Baru</span>
                    </Link>
                    <Link
                      href="/pesanan"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-900"
                    >
                      <ShoppingBag className="w-4 h-4 text-orange-400" />
                      <span>Pesanan Saya</span>
                    </Link>
                    <Link
                      href="/profil"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-900"
                    >
                      <User className="w-4 h-4 text-zinc-400" />
                      <span>Edit Profil & Password</span>
                    </Link>
                  </>
                )}
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-950/20"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar Akun</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-center py-2.5 rounded-xl border border-zinc-800 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="text-center py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-sm font-semibold text-white shadow-md shadow-red-600/30"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<div className="h-16 sm:h-20 bg-[#090a0f] border-b border-zinc-800/80" />}>
      <NavbarContent />
    </Suspense>
  );
}
