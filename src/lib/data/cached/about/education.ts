import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function listPublicEducation() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.about);

  return prisma.education.findMany({
    orderBy: [{ sortOrder: "asc" }, { startYear: "desc" }, { id: "asc" }],
    select: {
      id: true,
      institution: true,
      qualification: true,
      startYear: true,
      endYear: true,
      description: true,
      sortOrder: true,
    },
  });
}
