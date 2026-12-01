import { ShieldAlert } from "lucide-react";
import AccountSettingsForm from "@/components/account/AccountSettingsForm";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-red-500">
          Keamanan & Profil
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Keamanan Akun Admin
        </h1>
        <p className="text-sm text-zinc-400">
          Kelola informasi akun dan segera ubah kata sandi default demi keamanan panel admin.
        </p>
      </div>

      <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/60 flex items-start gap-3 text-xs text-amber-200">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-amber-300 block mb-0.5">Tips Keamanan Launch Publik:</strong>
          Jika akun ini masih menggunakan kata sandi awal, segera ganti dengan kata sandi baru yang kuat dan unik. Kata sandi baru tidak akan tertimpa saat deploy ulang.
        </p>
      </div>

      <AccountSettingsForm loginRedirectPath="/admin/pengaturan" />
    </div>
  );
}
