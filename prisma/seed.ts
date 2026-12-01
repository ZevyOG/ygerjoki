import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim() || "admin@ygerjoki.com";
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();
  const adminName = process.env.ADMIN_NAME?.trim() || "Admin YgerJoki";

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
    select: { id: true, email: true, role: true },
  });

  if (existingAdmin) {
    if (existingAdmin.role !== "ADMIN") {
      await prisma.user.update({
        where: { id: existingAdmin.id },
        data: { role: "ADMIN" },
      });
    }
    console.log(`[Seed] Akun admin sudah terdaftar (${existingAdmin.email}), password tidak diubah.`);
    return;
  }

  if (!adminPassword || adminPassword.length < 8) {
    console.warn(
      "[Seed] Akun admin belum dibuat karena ADMIN_PASSWORD belum disetel atau kurang dari 8 karakter."
    );
    return;
  }

  console.log(`[Seed] Membuat akun admin awal: ${adminEmail}`);
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.create({
    data: {
      email: adminEmail,
      name: adminName,
      passwordHash: hashedPassword,
      role: "ADMIN",
      phone: "08139170063",
    },
  });

  console.log(`[Seed] Sukses! Admin siap digunakan: ${admin.email} (${admin.id})`);
}

main()
  .catch((e) => {
    console.warn("[Seed Warning] Gagal seeding database:", e?.message || e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
