import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { PublishStatus } from "@prisma/client";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";

export async function getHomeContent() {
  "use cache";
  cacheLife("days");
  cacheTag(
    CACHE_TAGS.profile,
    CACHE_TAGS.projects,
    CACHE_TAGS.skills,
    CACHE_TAGS.links,
  );

  const [profile, featuredProjects, skills, socialLinks] = await Promise.all([
    prisma.profile.findUnique({
      where: { id: "singleton" },
      select: {
        name: true,
        role: true,
        description: true,
        location: true,
        pronouns: true,
        photoUrl: true,
        photoAlt: true,
        typingPhrases: true,
        availabilityEnabled: true,
        availabilityText: true,
        resumeUrl: true,
        resumeFileName: true,
      },
    }),
    prisma.project.findMany({
      where: {
        status: PublishStatus.PUBLISHED,
        featured: true,
        deletedAt: null,
      },
      orderBy: { sortOrder: "asc" },
      take: 5,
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
    }),
    prisma.skill.findMany({
      where: {
        status: PublishStatus.PUBLISHED,
        deletedAt: null,
      },
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        name: true,
      },
    }),
    prisma.socialLink.findMany({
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
    }),
  ]);

  return {
    profile,
    featuredProjects,
    skills,
    socialLinks,
  };
}
