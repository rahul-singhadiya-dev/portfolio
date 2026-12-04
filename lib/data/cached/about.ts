import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";

export async function getAbout() {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAGS.about);

  const [about, timeline] = await Promise.all([
    prisma.about.findUnique({
      where: { id: "singleton" },
      select: {
        bio: true,
        photoUrl: true,
        photoAlt: true,
      },
    }),
    prisma.timelineItem.findMany({
      where: { deletedAt: null },
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        period: true,
        title: true,
        detail: true,
      },
    }),
  ]);

  return { about, timeline };
}
