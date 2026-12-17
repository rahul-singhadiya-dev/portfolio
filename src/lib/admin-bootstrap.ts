import { UserRole, type PrismaClient } from "@prisma/client";
import { hashPassword } from "better-auth/crypto";

/**
 * Seeds the initial ADMIN user and credential account from `ADMIN_EMAIL` and
 * `ADMIN_PASSWORD` when no admin user exists in the database yet.
 * Existing admin credentials (e.g. updated after login) are never overwritten.
 */
export async function ensureDefaultAdminUser(
  prisma: PrismaClient,
): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    return;
  }

  const existingAdmin = await prisma.user.findFirst({
    where: { role: UserRole.ADMIN },
    select: { id: true },
  });

  if (existingAdmin) {
    return;
  }

  const passwordHash = await hashPassword(password);

  await prisma.$transaction(async (tx) => {
    const existingUser = await tx.user.findUnique({
      where: { email },
      select: { id: true },
    });

    const userId = existingUser
      ? (
          await tx.user.update({
            where: { id: existingUser.id },
            data: { role: UserRole.ADMIN, emailVerified: true },
            select: { id: true },
          })
        ).id
      : (
          await tx.user.create({
            data: {
              email,
              name: "Admin",
              emailVerified: true,
              role: UserRole.ADMIN,
            },
            select: { id: true },
          })
        ).id;

    const existingCredential = await tx.account.findFirst({
      where: { userId, providerId: "credential" },
      select: { id: true },
    });

    if (!existingCredential) {
      await tx.account.create({
        data: {
          userId,
          accountId: userId,
          providerId: "credential",
          password: passwordHash,
        },
      });
    }
  });
}
