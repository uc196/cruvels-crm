import bcrypt from "bcryptjs";
import prisma from "../src/lib/prisma.js";

const ADMIN_EMAIL = "admin@cru.com";
const ADMIN_PASSWORD = "Admin12345!";

async function main() {
  const existingAdmin = await prisma.user.findUnique({
    where: {
      email: ADMIN_EMAIL,
    },
  });

  if (existingAdmin) {
    console.log("✅ Admin account already exists");
    return;
  }

  const hashedPassword = await bcrypt.hash(
    ADMIN_PASSWORD,
    12,
  );

  const admin = await prisma.user.create({
    data: {
      name: "Cruvels Admin",
      email: ADMIN_EMAIL,
      password: hashedPassword,
      role: "ADMIN",
      isActive: true,
    },
  });

  console.log("✅ Admin account created");
  console.log(`Email: ${admin.email}`);
  console.log(`Password: ${ADMIN_PASSWORD}`);
}

main()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });