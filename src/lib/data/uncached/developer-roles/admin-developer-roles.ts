import "server-only";
import { connection } from "next/server";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export async function listAdminDeveloperRoles() {
  await connection();
  await requireAdminPage("/admin/skills");

  return prisma.developerRole.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      name: true,
      slug: true,
      summary: true,
      sortOrder: true,
      isVisible: true,
      _count: {
        select: {
          projects: true,
          skills: true,
        },
      },
    },
  });
}
