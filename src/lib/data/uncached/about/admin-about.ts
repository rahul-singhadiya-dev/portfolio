import "server-only";
import { connection } from "next/server";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export async function getAdminAboutData() {
  await connection();
  await requireAdminPage("/admin/about");

  const [education, timelineEntries, certificates, projects] = await Promise.all([
    prisma.education.findMany({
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
    }),
    prisma.timelineEntry.findMany({
      orderBy: [{ sortOrder: "asc" }, { happenedOn: "desc" }, { id: "asc" }],
      select: {
        id: true,
        title: true,
        description: true,
        happenedOn: true,
        linkUrl: true,
        projectId: true,
        sortOrder: true,
      },
    }),
    prisma.certificate.findMany({
      orderBy: [{ sortOrder: "asc" }, { issuedOn: "desc" }, { id: "asc" }],
      select: {
        id: true,
        title: true,
        issuer: true,
        issuedOn: true,
        credentialUrl: true,
        imageUrl: true,
        imagePublicId: true,
        sortOrder: true,
      },
    }),
    prisma.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      select: { id: true, title: true },
    }),
  ]);

  return { education, timelineEntries, certificates, projects };
}
