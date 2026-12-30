import "server-only";
import { connection } from "next/server";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export async function getAdminProjectById(id: string) {
  await connection();
  await requireAdminPage(`/admin/projects/${id}`);

  return prisma.project.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      slug: true,
      tagline: true,
      summary: true,
      problem: true,
      solution: true,
      challenges: true,
      repoUrl: true,
      demoUrl: true,
      coverUrl: true,
      coverPublicId: true,
      isFeatured: true,
      isPublished: true,
      sortOrder: true,
      completedOn: true,
      developerRoles: { select: { id: true } },
      skills: { select: { id: true } },
      images: {
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: {
          id: true,
          url: true,
          publicId: true,
          altText: true,
          sortOrder: true,
        },
      },
    },
  });
}
