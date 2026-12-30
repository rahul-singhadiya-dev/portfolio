import "dotenv/config";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import bcrypt from "bcryptjs";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient, UserRole } from "../src/generated/prisma/client";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  throw new Error("DATABASE_URL is required.");
}

const MIN_PASSWORD_LENGTH = 10;
const BCRYPT_COST = 12;

async function main(): Promise<void> {
  const rl = readline.createInterface({ input, output });
  try {
    const defaultEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
    const emailInput = await rl.question(
      defaultEmail ? `Admin email (${defaultEmail}): ` : "Admin email: ",
    );
    const email = (emailInput.trim() || defaultEmail).toLowerCase();
    if (!email || !email.includes("@")) {
      throw new Error("A valid admin email is required.");
    }

    const newPassword = (await rl.question("New password (min 10 chars): ")).trim();
    if (newPassword.length < MIN_PASSWORD_LENGTH || newPassword.length > 128) {
      throw new Error("Password must be between 10 and 128 characters.");
    }

    const adapter = new PrismaNeon({ connectionString: DATABASE_URL });
    const prisma = new PrismaClient({ adapter });
    try {
      const passwordHash = await bcrypt.hash(newPassword, BCRYPT_COST);
      await prisma.user.upsert({
        where: { email },
        update: { passwordHash, role: UserRole.ADMIN },
        create: { email, passwordHash, role: UserRole.ADMIN },
      });
      console.info(`Password updated for ${email}.`);
    } finally {
      await prisma.$disconnect();
    }
  } finally {
    rl.close();
  }
}

main().catch((err: unknown) => {
  console.error("Failed to reset admin password:", err);
  process.exitCode = 1;
});
