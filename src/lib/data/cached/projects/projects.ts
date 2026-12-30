import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function listPublishedProjects() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.projects);

  return prisma.project.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      title: true,
      slug: true,
      tagline: true,
      summary: true,
      repoUrl: true,
      demoUrl: true,
      coverUrl: true,
      isFeatured: true,
      sortOrder: true,
      completedOn: true,
      developerRoles: {
        where: { isVisible: true },
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      skills: {
        where: { isVisible: true },
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: {
          id: true,
          name: true,
          iconKey: true,
        },
      },
    },
  });
}
