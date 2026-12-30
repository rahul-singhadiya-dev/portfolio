import "server-only";
import { connection } from "next/server";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export async function listAdminProjects() {
  await connection();
  await requireAdminPage("/admin/projects");

  return prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }, { id: "asc" }],
    select: {
      id: true,
      title: true,
      slug: true,
      tagline: true,
      coverUrl: true,
      isFeatured: true,
      isPublished: true,
      sortOrder: true,
      updatedAt: true,
      developerRoles: {
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: { id: true, name: true, slug: true },
      },
      skills: {
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: { id: true, name: true },
      },
    },
  });
}
