# 🛡️ YgerJoki - Website Joki Roblox Attack on Titan: Revolution (AOTR)

Website fullstack e-commerce layanan joki game Roblox **Attack on Titan: Revolution (AOTR)** bertema gaming dark mode dengan aksen crimson/orange, responsif mobile-first, aman, dan siap dijalankan.

---

## 🚀 Fitur Utama

- **Layanan Joki Level:**
  - Tarif Rp2.000 / level (minimal 1 level).
  - Quick-pick (+5, +10, +20, +50, +100) dan tombol increment/decrement (+ / -).
  - **Promo Diskon Otomatis:** Setiap pemesanan kelipatan 5 level (kelipatan Rp10.000: Rp10.000, Rp20.000, Rp30.000, dst) otomatis mendapat potongan **Rp2.000** flat (berlaku 1x per order).
- **Layanan Joki Prestige (Tahap 0 s.d 5):**
  - Prestige 0 → 1: Rp35.000
  - Prestige 1 → 2: Rp65.000
  - Prestige 2 → 3: Rp75.000
  - Prestige 3 → 4: Rp82.000
  - Prestige 4 → 5: Rp95.000
  - Akumulasi otomatis berdasarkan tahap yang dipilih (contoh: 0 → 2 = Rp100.000, 1 → 4 = Rp222.000, 0 → 5 = Rp352.000).
- **Kalkulasi Server-Side Ketat:** Seluruh harga dihitung dan divalidasi di server (`src/lib/pricing.ts`). Klien hanya menampilkan preview.
- **Pemesanan via WhatsApp Terintegrasi:**
  - Menyimpan pesanan ke database dengan status `PENDING` dan kode unik `#YGR-XXXXXX`.
  - Otomatis membuka tautan WhatsApp ke nomor resmi `08139170063` (`https://wa.me/628139170063`) dengan teks format lengkap yang sudah di-*encode*.
  - **Keamanan Akun:** Tidak pernah meminta atau menyimpan kata sandi akun Roblox di database. Data login dikirimkan secara langsung dan privat ke admin via WhatsApp.
- **Portal Customer:**
  - Registrasi & Login dengan cookie session `httpOnly` (JWT via `jose` + `bcryptjs`).
  - Halaman "Pesanan Saya" dengan filter status (PENDING, DIPROSES, SELESAI, DIBATALKAN).
  - Detail pesanan & nota transaksi (terlindungi dari IDOR).
  - Pengaturan profil & ganti kata sandi.
- **Portal Administrator:**
  - Dashboard statistik: Total pesanan, pesanan per status, total omset/pendapatan dari pesanan SELESAI, dan daftar pesanan terbaru.
  - Kelola pesanan: Cari & filter berdasarkan status/layanan/nama/username, ubah status, dan berikan catatan admin untuk customer.
  - Data pelanggan: Riwayat belanja dan total omset tiap pelanggan.
  - Proteksi route berbasis role di tingkat middleware dan API.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router, Turbopack) + TypeScript
- **Styling:** Tailwind CSS (Dark Gaming Theme)
- **Database & ORM:** SQLite via Prisma ORM (schema dibuat modular & 100% kompatibel untuk dipindahkan ke PostgreSQL)
- **Autentikasi:** Custom Session Cookie `httpOnly` dengan JWT (`jose`), password di-hash dengan `bcryptjs`
- **Validasi:** Zod
- **Ikon:** Lucide React (tanpa aset/gambar berhak cipta)

---

## 📋 Prasyarat

- Node.js versi 18+ (direkomendasikan v20+)
- npm versi 9+

---

## ⚙️ Panduan Instalasi & Menjalankan Proyek

### 1. Salin Environment Variable
Pastikan file `.env` sudah dibuat (tersedia contoh di `.env.example`):

```bash
# Salin konfigurasi contoh
cp .env.example .env
```

Isi file `.env`:
```env
# Database SQLite (dapat diganti dengan url PostgreSQL)
DATABASE_URL="file:./dev.db"

# Secret Key JWT Session
JWT_SECRET="super-secret-jwt-key-ygerjoki-aotr-change-in-production-2026"

# Kredensial Akun Admin Awal (Seed)
ADMIN_NAME="Admin YgerJoki"
ADMIN_EMAIL="admin@ygerjoki.com"
ADMIN_PASSWORD="AdminPassword123!"

# WhatsApp Admin Toko
NEXT_PUBLIC_WA_NUMBER="628139170063"
```

### 2. Install Dependensi
```bash
npm install
```

### 3. Inisialisasi Database & Migrasi Prisma
Sinkronkan skema database ke SQLite:
```bash
npx prisma db push
```

### 4. Eksekusi Script Seeding Akun Admin
Buat akun admin awal secara otomatis:
```bash
npm run seed
```

> **Akun Admin Bawaan:**
> - **Email:** `admin@ygerjoki.com`
> - **Password:** `AdminPassword123!`

### 5. Jalankan Unit Test Logika Harga
Pastikan seluruh aturan diskon dan kalkulasi harga lolos uji:
```bash
npm test
```

### 6. Jalankan Server Development
```bash
npm run dev
```

Buka peramban di: **`http://localhost:3000`**

---

## 💰 Cara Mengubah Tarif & Aturan Harga

Seluruh konfigurasi harga tersentralisasi dalam file:
📂 **`src/lib/pricing.ts`**

Contoh jika ingin mengubah harga per level atau tahapan prestige:
```typescript
export const PRICING_CONFIG = {
  LEVEL: {
    PRICE_PER_LEVEL: 2000,    // Ubah tarif per level di sini
    DISCOUNT_STEP_LEVELS: 5,  // Kelipatan level untuk diskon
    DISCOUNT_AMOUNT: 2000,    // Besaran potongan promo
    MIN_LEVELS: 1,
    MAX_LEVELS: 300,
    QUICK_PICKS: [5, 10, 20, 50, 100],
  },
  PRESTIGE: {
    STAGES: [
      { from: 0, to: 1, price: 35000 },
      { from: 1, to: 2, price: 65000 },
      { from: 2, to: 3, price: 75000 },
      { from: 3, to: 4, price: 82000 },
      { from: 4, to: 5, price: 95000 },
    ],
    MIN_PRESTIGE: 0,
    MAX_PRESTIGE: 5,
  },
} as const;
```

Setelah mengubah angka di atas, jalankan kembali:
```bash
npm test
```
untuk memastikan tidak ada logika yang rusak.

---

## 🔐 Keamanan Sistem

1. **Anti-IDOR:** Endpoint `/api/orders/[code]` memverifikasi bahwa ID pemesan cocok dengan session user aktif (kecuali role ADMIN).
2. **Pencegahan Akses Antar Role:**
   - Halaman `/admin/*` hanya dapat diakses oleh user ber-role `ADMIN`. Customer yang mencoba mengakses otomatis dialihkan ke `/order`.
   - Admin tidak dapat mengakses halaman form order customer (`/order`, `/pesanan`, `/profil`) dan otomatis dialihkan ke `/admin`.
3. **Penyimpanan Password Aman:**
   - Password akun web di-hash menggunakan `bcryptjs` salt rounds 10.
   - **Password Roblox TIDAK PERNAH diminta atau disimpan** di database guna menjaga keamanan akun pemain.
4. **Rate Limiting:** Proteksi login & pendaftaran terhadap serangan *brute force* di sisi server.
