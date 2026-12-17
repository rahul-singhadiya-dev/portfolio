import "server-only";
import { requireAdminSession } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";

export async function getAdminContent() {
  await requireAdminSession();

  const [profile, about, timeline, projects, projectCategories, skills, links] =
    await Promise.all([
      prisma.profile.findUnique({
        where: { id: "singleton" },
      }),
      prisma.about.findUnique({
        where: { id: "singleton" },
      }),
      prisma.timelineItem.findMany({
        where: { deletedAt: null },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.project.findMany({
        where: { deletedAt: null },
        orderBy: { sortOrder: "asc" },
        include: {
          images: {
            orderBy: { sortOrder: "asc" },
          },
        },
      }),
      prisma.projectCategory.findMany({
        orderBy: { sortOrder: "asc" },
      }),
      prisma.skill.findMany({
        where: { deletedAt: null },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.socialLink.findMany({
        where: { deletedAt: null },
        orderBy: { sortOrder: "asc" },
      }),
    ]);

  return {
    profile,
    about,
    timeline,
    projects,
    projectCategories,
    skills,
    links,
  };
}
