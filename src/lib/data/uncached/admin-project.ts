import "server-only";
import { requireAdminSession } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";

export async function getProjectBySlugAdmin(slug: string) {
  await requireAdminSession();

  return prisma.project.findFirst({
    where: {
      slug,
      deletedAt: null,
    },
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}
