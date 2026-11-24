# 🌐 Panduan Mengonlinekan YgerJoki Agar Dapat Diakses Semua Orang & Semua Platform

Agar website **YgerJoki** dapat diakses oleh **semua orang di internet** (bukan hanya di komputer lokal Anda) dan bisa berjalan mulus di **semua platform digital** (HP Android, iPhone/iOS, iPad, Tablet, Laptop, dan PC), ikuti panduan praktis berikut.

---

## 📱 1. Akses di HP / Perangkat Lain Saat Ini (Jaringan Lokal / WiFi)

Jika HP atau perangkat lain Anda terhubung ke **jaringan WiFi yang sama** dengan laptop/komputer ini:

1. Buka browser (Chrome / Safari) di HP Anda.
2. Masukkan alamat IP lokal komputer Anda:
   👉 **`http://172.16.0.180:3000`**
3. Website akan langsung terbuka responsif di layar ponsel Anda!
4. **Jadikan Aplikasi di Layar Utama (PWA):**
   - **Di Android (Chrome):** Klik titik tiga di pojok kanan atas → Pilih **"Tambahkan ke Layar Utama" (Install App)**.
   - **Di iPhone (Safari):** Klik tombol Share (ikon kotak panah ke atas) → Pilih **"Add to Home Screen"**.
   - Icon dan logo YgerJoki akan muncul di menu HP Anda seperti aplikasi native tanpa perlu download dari PlayStore/AppStore.

---

## 🌍 2. Mengonlinekan ke Seluruh Dunia 24 Jam Nonstop (Gratis & Mudah)

Agar teman, pelanggan, atau siapa saja di seluruh dunia bisa mengakses website ini melalui internet (meskipun komputer Anda sedang mati), gunakan layanan **Cloud Hosting**.

Pilihan terbaik dan paling populer untuk **Next.js** adalah **Vercel** (platform resmi pembuat Next.js).

### Langkah-langkah Deploy ke Vercel (100% Gratis):

#### Langkah A: Simpan Kode ke GitHub
1. Buka terminal proyek dan inisialisasi git:
   ```bash
   git add .
   git commit -m "feat: YgerJoki website fullstack siap online"
   ```
2. Buat repositori baru di [GitHub.com](https://github.com/new) bernama `ygerjoki`.
3. Push kode Anda ke GitHub:
   ```bash
   git remote add origin https://github.com/USERNAME_ANDA/ygerjoki.git
   git branch -M main
   git push -u origin main
   ```

#### Langkah B: Buat Database Online Gratis (Supabase / Neon)
Karena server Vercel bersifat *serverless* di cloud (tidak menyimpan file SQLite lokal secara permanen saat reboot), gunakan database PostgreSQL gratis:
1. Buka [Supabase.com](https://supabase.com) atau [Neon.tech](https://neon.tech) (gratis).
2. Buat project baru dan salin **Connection String URI** (contoh: `postgresql://postgres:password@ep-xyz.neon.tech/neondb?sslmode=require`).
3. Ubah provider di `prisma/schema.prisma` dari `"sqlite"` menjadi `"postgresql"`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

#### Langkah C: Hubungkan ke Vercel
1. Buka [Vercel.com](https://vercel.com) dan login dengan akun GitHub Anda.
2. Klik **"Add New"** → **"Project"** → Pilih repositori **`ygerjoki`**.
3. Pada bagian **Environment Variables**, tambahkan:
   - `DATABASE_URL`: *(Connection string dari Supabase / Neon)*
   - `JWT_SECRET`: `super-secret-jwt-key-ygerjoki-aotr-change-in-production-2026`
   - `ADMIN_NAME`: `Admin YgerJoki`
   - `ADMIN_EMAIL`: `admin@ygerjoki.com`
   - `ADMIN_PASSWORD`: `AdminPassword123!`
   - `NEXT_PUBLIC_WA_NUMBER`: `628139170063`
4. Klik **Deploy**!
5. Dalam waktu 1-2 menit, website Anda sudah aktif di internet dengan link HTTPS gratis:
   👉 **`https://ygerjoki.vercel.app`** (bisa dipasangi domain custom seperti `.com` atau `.id` kapan saja).

---

## ⚡ 3. Opsi Alternatif: Deploy Instan dengan SQLite (Railway / Render)

Jika Anda ingin tetap menggunakan database **SQLite bawaan tanpa setup database eksternal**:
1. Buka [Railway.app](https://railway.app).
2. Hubungkan repositori GitHub Anda.
3. Railway otomatis menjalankan server Node.js lengkap dengan file SQLite `dev.db` yang tetap tersimpan.
4. Railway menyediakan domain publik gratis ber-SSL (HTTPS) yang bisa dibuka semua orang.

---

## 📱 4. Optimasi Multi-Platform yang Sudah Diterapkan

Website YgerJoki sudah dilengkapi dengan berbagai fitur modern agar optimal di semua platform digital:
- **Mobile-First Responsive:** Tampilan menyesuaikan otomatis di smartphone, tablet, laptop, dan monitor desktop.
- **PWA Ready (`manifest.json`):** Dapat diinstal di layar beranda Android & iOS layaknya aplikasi native.
- **OpenGraph & Twitter Cards:** Ketika link dibagikan di WhatsApp, Telegram, Discord, Facebook, atau Twitter, otomatis muncul kartu preview profesional dengan judul, deskripsi, dan logo YgerJoki.
- **Dark Gaming Theme:** Hemat baterai layar OLED di perangkat seluler dan nyaman di mata pengguna.
- **Fast WhatsApp Deep Linking:** Otomatis membuka aplikasi WhatsApp resmi di Android & iOS, atau WhatsApp Web di desktop/laptop.
