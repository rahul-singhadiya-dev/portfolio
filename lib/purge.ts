import "server-only";
import { deleteCloudinaryAssets } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function getPurgeCutoff(now: Date = new Date()): Date {
  return new Date(now.getTime() - ONE_DAY_MS);
}

export async function purgeExpiredSoftDeletes(now: Date = new Date()) {
  const cutoff = getPurgeCutoff(now);

  const expiredProjects = await prisma.project.findMany({
    where: { deletedAt: { lt: cutoff } },
    select: {
      id: true,
      images: { select: { publicId: true } },
    },
  });

  if (expiredProjects.length > 0) {
    const assets = expiredProjects.flatMap((project) =>
      project.images.map((img) => ({
        publicId: img.publicId,
        resourceType: "image" as const,
      })),
    );
    await deleteCloudinaryAssets(assets);
  }

  const [projectsResult, timelineResult, skillsResult, linksResult] =
    await prisma.$transaction([
      prisma.project.deleteMany({ where: { deletedAt: { lt: cutoff } } }),
      prisma.timelineItem.deleteMany({ where: { deletedAt: { lt: cutoff } } }),
      prisma.skill.deleteMany({ where: { deletedAt: { lt: cutoff } } }),
      prisma.socialLink.deleteMany({ where: { deletedAt: { lt: cutoff } } }),
    ]);

  return {
    purgedProjects: projectsResult.count,
    purgedTimelineItems: timelineResult.count,
    purgedSkills: skillsResult.count,
    purgedLinks: linksResult.count,
  };
}
