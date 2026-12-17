import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { PublishStatus } from "@prisma/client";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";
import { DEFAULT_PROJECT_CATEGORIES } from "@/lib/project-categories";

export async function getProjectCategories() {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAGS.projects);

  const categories = await prisma.projectCategory.findMany({
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      slug: true,
      label: true,
      sortOrder: true,
    },
  });

  return categories.length > 0 ? categories : DEFAULT_PROJECT_CATEGORIES;
}

export async function getProjects() {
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
      id: true,
      slug: true,
      title: true,
      tagline: true,
      category: true,
      liveUrl: true,
      githubUrl: true,
      stack: true,
      proofStatus: true,
      proofCheckedAt: true,
      images: {
        orderBy: { sortOrder: "asc" },
        take: 1,
        select: {
          url: true,
          alt: true,
          width: true,
          height: true,
        },
      },
    },
  });
}
