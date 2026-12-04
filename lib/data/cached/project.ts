import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { PublishStatus } from "@prisma/client";
import { CACHE_TAGS, projectSlugTag } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";

export async function getProjectBySlug(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAGS.projects, projectSlugTag(slug));

  return prisma.project.findFirst({
    where: {
      slug,
      status: PublishStatus.PUBLISHED,
      deletedAt: null,
    },
    select: {
      id: true,
      slug: true,
      title: true,
      tagline: true,
      summary: true,
      category: true,
      liveUrl: true,
      githubUrl: true,
      stack: true,
      proofStatus: true,
      proofCheckedAt: true,
      updatedAt: true,
      images: {
        orderBy: { sortOrder: "asc" },
        select: {
          id: true,
          url: true,
          alt: true,
          width: true,
          height: true,
        },
      },
    },
  });
}
