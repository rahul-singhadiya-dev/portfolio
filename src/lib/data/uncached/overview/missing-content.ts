import "server-only";
import { connection } from "next/server";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export type MissingContentItem = {
  id: string;
  label: string;
  href: string;
};

export async function getAdminMissingContent(): Promise<MissingContentItem[]> {
  await connection();
  await requireAdminPage("/admin");

  const [profile, resume, publishedProjectCount, roleWithoutProjectCount, socialCount] =
    await Promise.all([
      prisma.profile.findFirst({
        select: { photoUrl: true, email: true, description: true },
      }),
      prisma.resume.findFirst({ select: { id: true } }),
      prisma.project.count({ where: { isPublished: true } }),
      prisma.developerRole.count({
        where: { isVisible: true, projects: { none: { isPublished: true } } },
      }),
      prisma.socialLink.count({ where: { isVisible: true } }),
    ]);

  const missing: MissingContentItem[] = [];
  if (!profile?.photoUrl) {
    missing.push({
      id: "profile-photo",
      label: "Upload a profile photo",
      href: "/admin/profile",
    });
  }
  if (!resume) {
    missing.push({
      id: "resume",
      label: "Upload your resume PDF",
      href: "/admin/links",
    });
  }
  if (publishedProjectCount === 0) {
    missing.push({
      id: "projects",
      label: "Publish at least one project",
      href: "/admin/projects/new",
    });
  }
  if (roleWithoutProjectCount > 0) {
    missing.push({
      id: "roles-empty",
      label: `${roleWithoutProjectCount} visible ${roleWithoutProjectCount === 1 ? "role has" : "roles have"} no published project`,
      href: "/admin/projects",
    });
  }
  if (socialCount === 0) {
    missing.push({
      id: "social-links",
      label: "Add your GitHub, LinkedIn, or X link",
      href: "/admin/links",
    });
  }

  return missing;
}
