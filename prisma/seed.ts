import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const demoPasswordHash = await bcrypt.hash("123456", 10);
  const adminPasswordHash = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "user@demo.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "user@demo.com",
      phone: "+2348000000000",
      passwordHash: demoPasswordHash,
      role: "USER",
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@mycredscore.com" },
    update: {},
    create: {
      name: "MyCredScore Admin",
      email: "admin@mycredscore.com",
      phone: "+2348132471238",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
    },
  });

  console.log("Seeded: user@demo.com / 123456 and admin@mycredscore.com / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
