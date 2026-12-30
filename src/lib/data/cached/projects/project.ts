import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function getPublishedProjectBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.projects, CACHE_TAGS.project(slug));

  return prisma.project.findFirst({
    where: {
      slug,
      isPublished: true,
    },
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
      isFeatured: true,
      sortOrder: true,
      completedOn: true,
      updatedAt: true,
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
      images: {
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: {
          id: true,
          url: true,
          altText: true,
          sortOrder: true,
        },
      },
    },
  });
}
