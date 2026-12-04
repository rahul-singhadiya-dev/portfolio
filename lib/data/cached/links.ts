import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { PublishStatus } from "@prisma/client";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";

export async function getSocialLinks() {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAGS.links);

  return prisma.socialLink.findMany({
    where: {
      status: PublishStatus.PUBLISHED,
      deletedAt: null,
    },
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      platform: true,
      url: true,
      handle: true,
    },
  });
}
