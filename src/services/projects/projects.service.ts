import "server-only";
import { AppError } from "@/lib/api/response";
import { prisma } from "@/lib/db/client";
import { mapDbError } from "@/lib/db/errors";
import type {
  ProjectInput,
  UpdateProjectInput,
} from "@/lib/schemas/projects/project";
import { deleteCloudinaryAsset } from "@/lib/uploads/cloudinary";

export async function createProject(input: ProjectInput) {
  const created = await prisma.project
    .create({
      data: {
        title: input.title,
        slug: input.slug,
        tagline: input.tagline,
        summary: input.summary,
        problem: input.problem,
        solution: input.solution,
        challenges: input.challenges ?? null,
        repoUrl: input.repoUrl ?? null,
        demoUrl: input.demoUrl ?? null,
        coverUrl: input.coverUrl ?? null,
        coverPublicId: input.coverPublicId ?? null,
        isFeatured: input.isFeatured,
        isPublished: input.isPublished,
        sortOrder: input.sortOrder ?? 0,
        completedOn: input.completedOn ?? null,
        developerRoles: {
          connect: input.developerRoleIds.map((id) => ({ id })),
        },
        skills: {
          connect: input.skillIds.map((id) => ({ id })),
        },
        images: {
          create: input.images.map((image, index) => ({
            url: image.url,
            publicId: image.publicId,
            altText: image.altText,
            sortOrder: image.sortOrder ?? index,
          })),
        },
      },
      select: { id: true, slug: true },
    })
    .catch(mapDbError);

  return created;
}

export async function updateProject(input: UpdateProjectInput) {
  const existing = await prisma.project.findUnique({
    where: { id: input.id },
    select: {
      id: true,
      slug: true,
      coverPublicId: true,
      images: { select: { publicId: true } },
    },
  });

  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Project not found.");
  }

  const updated = await prisma
    .$transaction(async (tx) => {
      await tx.projectImage.deleteMany({ where: { projectId: input.id } });

      return tx.project.update({
        where: { id: input.id },
        data: {
          title: input.title,
          slug: input.slug,
          tagline: input.tagline,
          summary: input.summary,
          problem: input.problem,
          solution: input.solution,
          challenges: input.challenges ?? null,
          repoUrl: input.repoUrl ?? null,
          demoUrl: input.demoUrl ?? null,
          coverUrl: input.coverUrl ?? null,
          coverPublicId: input.coverPublicId ?? null,
          isFeatured: input.isFeatured,
          isPublished: input.isPublished,
          sortOrder: input.sortOrder ?? 0,
          completedOn: input.completedOn ?? null,
          developerRoles: {
            set: input.developerRoleIds.map((id) => ({ id })),
          },
          skills: {
            set: input.skillIds.map((id) => ({ id })),
          },
          images: {
            create: input.images.map((image, index) => ({
              url: image.url,
              publicId: image.publicId,
              altText: image.altText,
              sortOrder: image.sortOrder ?? index,
            })),
          },
        },
        select: { id: true, slug: true },
      });
    })
    .catch(mapDbError);

  if (existing.coverPublicId && existing.coverPublicId !== input.coverPublicId) {
    await deleteCloudinaryAsset(existing.coverPublicId, "image");
  }

  const nextImageIds = new Set(input.images.map((img) => img.publicId));
  for (const oldImage of existing.images) {
    if (!nextImageIds.has(oldImage.publicId)) {
      await deleteCloudinaryAsset(oldImage.publicId, "image");
    }
  }

  return { updated, previousSlug: existing.slug };
}

export async function deleteProject(id: string) {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: {
      id: true,
      slug: true,
      coverPublicId: true,
      images: { select: { publicId: true } },
    },
  });

  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Project not found.");
  }

  await prisma.project.delete({ where: { id } }).catch(mapDbError);

  await deleteCloudinaryAsset(existing.coverPublicId, "image");
  for (const image of existing.images) {
    await deleteCloudinaryAsset(image.publicId, "image");
  }

  return { id: existing.id, slug: existing.slug };
}

export async function reorderProjects(orderedIds: readonly string[]): Promise<void> {
  await prisma
    .$transaction(
      orderedIds.map((id, index) =>
        prisma.project.update({
          where: { id },
          data: { sortOrder: index },
          select: { id: true },
        }),
      ),
    )
    .catch(mapDbError);
}
