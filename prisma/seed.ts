import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@ygerjoki.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "AdminPassword123!";
  const adminName = process.env.ADMIN_NAME || "Admin YgerJoki";

  console.log(`[Seed] Inisialisasi akun admin: ${adminEmail}`);

  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      passwordHash: hashedPassword,
      role: "ADMIN",
    },
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash: hashedPassword,
      role: "ADMIN",
      phone: "08139170063",
    },
  });

  console.log(`[Seed] Sukses! Admin siap digunakan:`);
  console.log(` - ID: ${admin.id}`);
  console.log(` - Email: ${admin.email}`);
  console.log(` - Role: ${admin.role}`);
}

main()
  .catch((e) => {
    console.error("[Seed] Gagal seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
