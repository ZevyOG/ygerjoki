import assert from "node:assert";

const BASE_URL = "http://localhost:3000";

console.log("=== MENJALANKAN UJI END-TO-END (E2E) YGERJOKI ===");

let passed = 0;
let total = 0;

function it(desc: string, fn: () => void | Promise<void>) {
  total++;
  return Promise.resolve()
    .then(fn)
    .then(() => {
      console.log(`  ✓ ${desc}`);
      passed++;
    })
    .catch((err) => {
      console.error(`  ✗ ${desc}`);
      console.error("    Error:", err.message || err);
      throw err;
    });
}

function parseCookies(res: Response): string[] {
  // Ambil set-cookie header
  const headers = res.headers;
  // Node 18+ fetch getSetCookie
  if (typeof (headers as any).getSetCookie === "function") {
    return (headers as any).getSetCookie();
  }
  const raw = headers.get("set-cookie");
  return raw ? [raw] : [];
}

function getCookieValue(cookieHeaders: string[], name: string): string | null {
  for (const h of cookieHeaders) {
    const parts = h.split(";")[0].split("=");
    if (parts[0].trim() === name) {
      return parts.slice(1).join("=").trim();
    }
  }
  return null;
}

async function runTests() {
  let customerCookie = "";
  let adminCookie = "";
  let createdOrderCode = "";

  // 1. Uji Akses Halaman Beranda
  await it("Halaman Utama (/) dapat diakses dan merender konten gaming AOTR", async () => {
    const res = await fetch(`${BASE_URL}/`);
    assert.strictEqual(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes("YgerJoki") || html.includes("YGER"));
    assert.ok(html.includes("AOTR"));
    assert.ok(html.includes("Joki Level") || html.includes("Level"));
  });

  // 2. Uji Registrasi Customer
  await it("Registrasi Customer Baru (Eren Tester)", async () => {
    const uniqueEmail = `eren_${Date.now()}@test.com`;
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Eren Tester",
        email: uniqueEmail,
        password: "Password123!",
        phone: "081234567890",
      }),
    });

    const data = await res.json();
    assert.strictEqual(res.status, 200, JSON.stringify(data));
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.user.role, "CUSTOMER");

    const cookieHeaders = parseCookies(res);
    const token = getCookieValue(cookieHeaders, "yger_auth_token");
    assert.ok(token, "Cookie yger_auth_token harus disertakan");
    customerCookie = `yger_auth_token=${token}`;
  });

  // 3. Uji Buat Order Level 10 & Aturan Diskon Rp18.000
  await it("Buat Order Level 10: Harga asli Rp20.000, diskon Rp2.000, total Rp18.000", async () => {
    const res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: customerCookie,
      },
      body: JSON.stringify({
        serviceType: "LEVEL",
        levels: 10,
        robloxUsername: "Eren_TitanAOTR",
        note: "Tolong fokus raid Shiganshina",
      }),
    });

    const data = await res.json();
    assert.strictEqual(res.status, 200, JSON.stringify(data));
    assert.strictEqual(data.success, true);

    const order = data.order;
    assert.ok(order.code.startsWith("#YGR-"), `Kode order tidak valid: ${order.code}`);
    assert.strictEqual(order.originalPrice, 20000, "Harga asli harus 20000");
    assert.strictEqual(order.discount, 2000, "Diskon harus 2000");
    assert.strictEqual(order.totalPrice, 18000, "Total harga wajib Rp18.000");
    assert.strictEqual(order.status, "PENDING");
    assert.strictEqual(order.robloxUsername, "Eren_TitanAOTR");

    // Simpan kode order untuk pengujian selanjutnya
    createdOrderCode = order.code;

    // Verifikasi WhatsApp Link
    assert.ok(data.whatsappUrl, "URL WhatsApp harus ada");
    assert.ok(data.whatsappUrl.startsWith("https://wa.me/628139170063"));
    const decodedUrl = decodeURIComponent(data.whatsappUrl);
    assert.ok(decodedUrl.includes("Halo YgerJoki, saya mau order joki AOTR."));
    assert.ok(decodedUrl.includes(createdOrderCode));
    assert.ok(decodedUrl.includes("Eren Tester"));
    assert.ok(decodedUrl.includes("Eren_TitanAOTR"));
    assert.ok(decodedUrl.includes("Harga: Rp20.000"));
    assert.ok(decodedUrl.includes("Diskon: Rp2.000"));
    assert.ok(decodedUrl.includes("Total: Rp18.000"));
    assert.ok(decodedUrl.includes("Catatan: Tolong fokus raid Shiganshina"));
  });

  // 4. Uji Detail Pesanan & Riwayat Customer
  await it("Customer dapat melihat detail pesanannya sendiri", async () => {
    const res = await fetch(`${BASE_URL}/api/orders/${encodeURIComponent(createdOrderCode)}`, {
      headers: { Cookie: customerCookie },
    });
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.order.code, createdOrderCode);
    assert.strictEqual(data.order.totalPrice, 18000);
  });

  // 5. Uji Proteksi IDOR (Customer lain dilarang melihat pesanan orang lain)
  await it("Proteksi IDOR: Customer lain ditolak (403 Forbidden) saat mengakses pesanan orang lain", async () => {
    // Daftarkan customer kedua (Armin)
    const arminRes = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Armin Tester",
        email: `armin_${Date.now()}@test.com`,
        password: "Password123!",
      }),
    });
    const arminToken = getCookieValue(parseCookies(arminRes), "yger_auth_token");
    const arminCookie = `yger_auth_token=${arminToken}`;

    // Armin mencoba membaca order milik Eren
    const idorRes = await fetch(`${BASE_URL}/api/orders/${encodeURIComponent(createdOrderCode)}`, {
      headers: { Cookie: arminCookie },
    });
    assert.strictEqual(idorRes.status, 403, "Harus ditolak dengan 403 Forbidden");
  });

  // 6. Uji Login Admin
  await it("Login Admin (admin@ygerjoki.com)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "admin@ygerjoki.com",
        password: "AdminPassword123!",
      }),
    });

    const data = await res.json();
    assert.strictEqual(res.status, 200, JSON.stringify(data));
    assert.strictEqual(data.user.role, "ADMIN");
    assert.strictEqual(data.redirectTo, "/admin");

    const token = getCookieValue(parseCookies(res), "yger_auth_token");
    assert.ok(token);
    adminCookie = `yger_auth_token=${token}`;
  });

  // 7. Uji Dashboard Admin Stats & Daftar Pesanan
  await it("Admin Dashboard Stats memuat antrean pesanan", async () => {
    const res = await fetch(`${BASE_URL}/api/admin/stats`, {
      headers: { Cookie: adminCookie },
    });
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.ok(data.metrics.totalOrders >= 1);
    assert.ok(data.metrics.pendingOrders >= 1);
  });

  // 8. Uji Admin Mengubah Status Order (PENDING -> DIPROSES)
  await it("Admin mengubah status pesanan menjadi DIPROSES dengan catatan", async () => {
    const res = await fetch(`${BASE_URL}/api/admin/orders/${encodeURIComponent(createdOrderCode)}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: adminCookie,
      },
      body: JSON.stringify({
        status: "DIPROSES",
        adminNote: "Akun sedang dimainkan oleh joki #1. Jangan login ya kak.",
      }),
    });

    const data = await res.json();
    assert.strictEqual(res.status, 200, JSON.stringify(data));
    assert.strictEqual(data.order.status, "DIPROSES");
    assert.strictEqual(data.order.adminNote, "Akun sedang dimainkan oleh joki #1. Jangan login ya kak.");
  });

  // 9. Uji Admin Menyelesaikan Order (DIPROSES -> SELESAI) & Update Omset
  await it("Admin menyelesaikan pesanan (SELESAI) dan omset toko bertambah Rp18.000", async () => {
    const res = await fetch(`${BASE_URL}/api/admin/orders/${encodeURIComponent(createdOrderCode)}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: adminCookie,
      },
      body: JSON.stringify({
        status: "SELESAI",
        adminNote: "Pengerjaan 10 level telah selesai dengan sukses! Terima kasih sudah order.",
      }),
    });

    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.order.status, "SELESAI");

    // Verifikasi di Stats
    const statsRes = await fetch(`${BASE_URL}/api/admin/stats`, {
      headers: { Cookie: adminCookie },
    });
    const statsData = await statsRes.json();
    assert.ok(statsData.metrics.totalRevenue >= 18000, "Pendapatan harus mencerminkan order selesai");
  });

  // 10. Uji Admin Melihat Data Pelanggan & Riwayat
  await it("Admin Data Pelanggan memuat profil dan riwayat order pelanggan", async () => {
    const res = await fetch(`${BASE_URL}/api/admin/customers`, {
      headers: { Cookie: adminCookie },
    });
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    const eren = data.customers.find((c: any) => c.name === "Eren Tester");
    assert.ok(eren, "Eren Tester harus ditemukan di database pelanggan");
    assert.strictEqual(eren.totalSpent, 18000);
  });

  console.log(`\n========================================`);
  console.log(`SELURUH UJI E2E BERHASIL: ${passed}/${total} skenario lolos sempurna!`);
  console.log(`========================================\n`);
}

runTests().catch((err) => {
  console.error("Uji E2E Gagal:", err);
  process.exit(1);
});
