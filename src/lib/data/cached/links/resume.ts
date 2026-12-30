import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function getPublicResume() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.resume);

  return prisma.resume.findFirst({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      fileName: true,
      updatedAt: true,
    },
  });
}
