import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("password123", 12);

  await prisma.user.upsert({
    where: { email: "damini@agency.local" },
    update: {},
    create: { name: "Damini", email: "damini@agency.local", password, role: Role.ADMIN }
  });

  await prisma.user.upsert({
    where: { email: "emmanuel@agency.local" },
    update: {},
    create: { name: "Emmanuel", email: "emmanuel@agency.local", password, role: Role.CONTROLLER }
  });

  // Editors are intentionally created by Damini from the admin user management screen.
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
