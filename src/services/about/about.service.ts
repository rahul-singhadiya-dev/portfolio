import "server-only";
import { AppError } from "@/lib/api/response";
import { prisma } from "@/lib/db/client";
import { mapDbError } from "@/lib/db/errors";
import type {
  CertificateInput,
  UpdateCertificateInput,
} from "@/lib/schemas/about/certificate";
import type {
  EducationInput,
  UpdateEducationInput,
} from "@/lib/schemas/about/education";
import type { ReorderAboutEntriesInput } from "@/lib/schemas/about/reorder";
import type {
  TimelineEntryInput,
  UpdateTimelineEntryInput,
} from "@/lib/schemas/about/timeline-entry";
import { deleteCloudinaryAsset } from "@/lib/uploads/cloudinary";

export async function createEducation(input: EducationInput) {
  return prisma.education
    .create({
      data: {
        institution: input.institution,
        qualification: input.qualification,
        startYear: input.startYear,
        endYear: input.endYear ?? null,
        description: input.description ?? null,
        sortOrder: input.sortOrder ?? 0,
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function updateEducation(input: UpdateEducationInput) {
  return prisma.education
    .update({
      where: { id: input.id },
      data: {
        institution: input.institution,
        qualification: input.qualification,
        startYear: input.startYear,
        endYear: input.endYear ?? null,
        description: input.description ?? null,
        sortOrder: input.sortOrder ?? 0,
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function deleteEducation(id: string) {
  await prisma.education.delete({ where: { id } }).catch(mapDbError);
  return { id };
}

export async function createTimelineEntry(input: TimelineEntryInput) {
  return prisma.timelineEntry
    .create({
      data: {
        title: input.title,
        description: input.description,
        happenedOn: input.happenedOn,
        linkUrl: input.linkUrl ?? null,
        projectId: input.projectId ?? null,
        sortOrder: input.sortOrder ?? 0,
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function updateTimelineEntry(input: UpdateTimelineEntryInput) {
  return prisma.timelineEntry
    .update({
      where: { id: input.id },
      data: {
        title: input.title,
        description: input.description,
        happenedOn: input.happenedOn,
        linkUrl: input.linkUrl ?? null,
        projectId: input.projectId ?? null,
        sortOrder: input.sortOrder ?? 0,
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function deleteTimelineEntry(id: string) {
  await prisma.timelineEntry.delete({ where: { id } }).catch(mapDbError);
  return { id };
}

export async function createCertificate(input: CertificateInput) {
  return prisma.certificate
    .create({
      data: {
        title: input.title,
        issuer: input.issuer,
        issuedOn: input.issuedOn,
        credentialUrl: input.credentialUrl ?? null,
        imageUrl: input.imageUrl ?? null,
        imagePublicId: input.imagePublicId ?? null,
        sortOrder: input.sortOrder ?? 0,
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function updateCertificate(input: UpdateCertificateInput) {
  const existing = await prisma.certificate.findUnique({
    where: { id: input.id },
    select: { id: true, imagePublicId: true },
  });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Certificate not found.");
  }

  const updated = await prisma.certificate
    .update({
      where: { id: input.id },
      data: {
        title: input.title,
        issuer: input.issuer,
        issuedOn: input.issuedOn,
        credentialUrl: input.credentialUrl ?? null,
        imageUrl: input.imageUrl ?? null,
        imagePublicId: input.imagePublicId ?? null,
        sortOrder: input.sortOrder ?? 0,
      },
      select: { id: true },
    })
    .catch(mapDbError);

  if (existing.imagePublicId && existing.imagePublicId !== input.imagePublicId) {
    await deleteCloudinaryAsset(existing.imagePublicId, "image");
  }

  return updated;
}

export async function deleteCertificate(id: string) {
  const existing = await prisma.certificate.findUnique({
    where: { id },
    select: { id: true, imagePublicId: true },
  });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Certificate not found.");
  }

  await prisma.certificate.delete({ where: { id } }).catch(mapDbError);
  await deleteCloudinaryAsset(existing.imagePublicId, "image");
  return { id };
}

export async function reorderAboutEntries(input: ReorderAboutEntriesInput): Promise<void> {
  if (input.list === "education") {
    await prisma
      .$transaction(
        input.orderedIds.map((id, index) =>
          prisma.education.update({
            where: { id },
            data: { sortOrder: index },
            select: { id: true },
          }),
        ),
      )
      .catch(mapDbError);
    return;
  }

  if (input.list === "timeline") {
    await prisma
      .$transaction(
        input.orderedIds.map((id, index) =>
          prisma.timelineEntry.update({
            where: { id },
            data: { sortOrder: index },
            select: { id: true },
          }),
        ),
      )
      .catch(mapDbError);
    return;
  }

  await prisma
    .$transaction(
      input.orderedIds.map((id, index) =>
        prisma.certificate.update({
          where: { id },
          data: { sortOrder: index },
          select: { id: true },
        }),
      ),
    )
    .catch(mapDbError);
}
