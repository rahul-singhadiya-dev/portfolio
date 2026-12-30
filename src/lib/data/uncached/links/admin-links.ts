import "server-only";
import { connection } from "next/server";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export async function getAdminLinksData() {
  await connection();
  await requireAdminPage("/admin/links");

  const [socialLinks, resume] = await Promise.all([
    prisma.socialLink.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: {
        id: true,
        platform: true,
        label: true,
        url: true,
        sortOrder: true,
        isVisible: true,
      },
    }),
    prisma.resume.findFirst({
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        url: true,
        publicId: true,
        fileName: true,
        updatedAt: true,
      },
    }),
  ]);

  return { socialLinks, resume };
}
