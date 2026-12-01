"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  KeyRound,
  Loader2,
} from "lucide-react";

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (!data.user || data.user.role !== "ADMIN") {
          router.push("/login?callbackUrl=/admin");
        } else {
          setAdminUser(data.user);
        }
      })
      .catch(() => router.push("/login?callbackUrl=/admin"))
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090a0f] flex items-center justify-center text-zinc-500 space-y-3 flex-col">
        <Loader2 className="w-8 h-8 animate-spin text-red-500" />
        <p className="text-sm">Memverifikasi hak akses admin...</p>
      </div>
    );
  }

  const navItems = [
    {
      label: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      active: pathname === "/admin",
    },
    {
      label: "Kelola Pesanan",
      href: "/admin/pesanan",
      icon: ShoppingBag,
      active: pathname.startsWith("/admin/pesanan"),
    },
    {
      label: "Data Pelanggan",
      href: "/admin/customer",
      icon: Users,
      active: pathname.startsWith("/admin/customer"),
    },
    {
      label: "Keamanan Akun",
      href: "/admin/pengaturan",
      icon: KeyRound,
      active: pathname.startsWith("/admin/pengaturan"),
    },
  ];

  return (
    <div className="min-h-screen bg-[#090a0f] text-zinc-100 flex flex-col md:flex-row">
      {/* Sidebar Mobile Toggle Topbar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-zinc-950 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center font-black text-xs text-white">
            Y
          </div>
          <span className="font-bold text-sm tracking-wider text-white">
            ADMIN <span className="text-red-500">PANEL</span>
          </span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-zinc-400 hover:text-white"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-zinc-950 border-r border-zinc-850 flex flex-col justify-between transition-transform duration-200 md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 space-y-6">
          {/* Logo Brand Admin */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 p-0.5 shadow-lg shadow-red-600/30">
              <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-red-500" />
              </div>
            </div>
            <div>
              <span className="text-base font-black tracking-wider text-white block">
                YGER<span className="text-red-500">JOKI</span>
              </span>
              <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest">
                Admin Panel
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    item.active
                      ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-zinc-900">
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
            >
              <span>Lihat Toko Publik</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* User Card & Logout */}
        <div className="p-4 border-t border-zinc-850 bg-zinc-950/60">
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="space-y-0.5 overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{adminUser?.name}</p>
              <p className="text-[11px] text-zinc-500 truncate">{adminUser?.email}</p>
            </div>
            <span className="px-1.5 py-0.5 text-[10px] font-black uppercase rounded bg-red-600/20 text-red-400 border border-red-500/30">
              Admin
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-950/30 border border-red-900/30 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#090a0f]" />}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}
