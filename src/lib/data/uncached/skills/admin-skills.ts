import "server-only";
import { connection } from "next/server";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export async function listAdminSkills() {
  await connection();
  await requireAdminPage("/admin/skills");

  return prisma.skill.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }, { id: "asc" }],
    select: {
      id: true,
      name: true,
      iconKey: true,
      sortOrder: true,
      isVisible: true,
      developerRoles: {
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: { id: true, name: true, slug: true },
      },
    },
  });
}
