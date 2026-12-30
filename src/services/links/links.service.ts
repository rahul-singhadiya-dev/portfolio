import "server-only";
import { AppError } from "@/lib/api/response";
import { prisma } from "@/lib/db/client";
import { mapDbError } from "@/lib/db/errors";
import type { UpdateResumeInput } from "@/lib/schemas/links/resume";
import type {
  SocialLinkInput,
  UpdateSocialLinkInput,
} from "@/lib/schemas/links/social-link";
import { deleteCloudinaryAsset } from "@/lib/uploads/cloudinary";
import {
  buildResumeDownloadUrl,
  sanitizeDownloadFileName,
} from "@/utils/links/resume-download";

export type ResumeDownload = {
  downloadUrl: string;
  fileName: string;
};

export async function getResumeDownload(): Promise<ResumeDownload> {
  const resume = await prisma.resume.findFirst({
    orderBy: { updatedAt: "desc" },
    select: {
      url: true,
      fileName: true,
    },
  });

  if (!resume) {
    throw new AppError(404, "NOT_FOUND", "No resume is currently available.");
  }

  try {
    return {
      downloadUrl: buildResumeDownloadUrl(resume.url, resume.fileName),
      fileName: sanitizeDownloadFileName(resume.fileName),
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Stored resume URL is invalid.";
    throw new AppError(500, "INTERNAL", message);
  }
}

export async function createSocialLink(input: SocialLinkInput) {
  return prisma.socialLink
    .create({
      data: {
        platform: input.platform,
        label: input.label,
        url: input.url,
        sortOrder: input.sortOrder ?? 0,
        isVisible: input.isVisible,
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function updateSocialLink(input: UpdateSocialLinkInput) {
  return prisma.socialLink
    .update({
      where: { id: input.id },
      data: {
        platform: input.platform,
        label: input.label,
        url: input.url,
        sortOrder: input.sortOrder ?? 0,
        isVisible: input.isVisible,
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function deleteSocialLink(id: string) {
  await prisma.socialLink.delete({ where: { id } }).catch(mapDbError);
  return { id };
}

export async function reorderSocialLinks(orderedIds: readonly string[]): Promise<void> {
  await prisma
    .$transaction(
      orderedIds.map((id, index) =>
        prisma.socialLink.update({
          where: { id },
          data: { sortOrder: index },
          select: { id: true },
        }),
      ),
    )
    .catch(mapDbError);
}

export async function updateResume(input: UpdateResumeInput) {
  const existing = await prisma.resume.findFirst({
    orderBy: { updatedAt: "desc" },
    select: { id: true, publicId: true },
  });

  const saved = existing
    ? await prisma.resume
        .update({
          where: { id: existing.id },
          data: {
            url: input.url,
            publicId: input.publicId,
            fileName: sanitizeDownloadFileName(input.fileName),
          },
          select: { id: true, fileName: true },
        })
        .catch(mapDbError)
    : await prisma.resume
        .create({
          data: {
            url: input.url,
            publicId: input.publicId,
            fileName: sanitizeDownloadFileName(input.fileName),
          },
          select: { id: true, fileName: true },
        })
        .catch(mapDbError);

  if (existing?.publicId && existing.publicId !== input.publicId) {
    await deleteCloudinaryAsset(existing.publicId, "raw");
  }

  return saved;
}
