import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { PublishStatus } from "@prisma/client";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";

export async function getPublishedSlugs() {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAGS.projects);

  return prisma.project.findMany({
    where: {
      status: PublishStatus.PUBLISHED,
      deletedAt: null,
    },
    orderBy: { sortOrder: "asc" },
    select: {
      slug: true,
      updatedAt: true,
    },
  });
}
