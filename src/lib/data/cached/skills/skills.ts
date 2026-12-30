import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function listPublicSkills() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.skills, CACHE_TAGS.developerRoles);

  return prisma.skill.findMany({
    where: { isVisible: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      name: true,
      iconKey: true,
      sortOrder: true,
      developerRoles: {
        where: { isVisible: true },
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: {
          id: true,
          slug: true,
          name: true,
        },
      },
    },
  });
}
