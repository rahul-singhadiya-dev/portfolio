import "server-only";
import { connection } from "next/server";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export async function getAdminProfile() {
  await connection();
  await requireAdminPage("/admin/profile");

  return prisma.profile.findFirst({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      fullName: true,
      photoUrl: true,
      photoPublicId: true,
      location: true,
      email: true,
      pronouns: true,
      description: true,
      cyclingPhrases: true,
      availability: true,
      availabilityLabel: true,
    },
  });
}
