import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AccountSettingsForm from "@/components/account/AccountSettingsForm";

export default function ProfilePage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-red-500">
            Pengaturan Akun
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Profil Pengguna
          </h1>
          <p className="text-sm text-zinc-400">
            Perbarui data diri dan kelola kata sandi akun YgerJoki Anda.
          </p>
        </div>

        <AccountSettingsForm loginRedirectPath="/profil" />
      </main>

      <Footer />
    </>
  );
}
