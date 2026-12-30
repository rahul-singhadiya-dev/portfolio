import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function listPublicDeveloperRoles() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.developerRoles, CACHE_TAGS.projects);

  return prisma.developerRole.findMany({
    where: {
      isVisible: true,
      projects: {
        some: { isPublished: true },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      name: true,
      slug: true,
      summary: true,
      sortOrder: true,
    },
  });
}
