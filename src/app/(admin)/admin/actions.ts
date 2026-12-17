"use server";

import { hashPassword, verifyPassword } from "better-auth/crypto";
import { PublishStatus, type Prisma } from "@prisma/client";
import { z, type ZodType } from "zod";
import { AuthError, requireAdminSession } from "@/lib/auth-helpers";
import {
  CACHE_TAGS,
  projectSlugTag,
  revalidateContentTags,
} from "@/lib/cache-tags";
import {
  deleteCloudinaryAsset,
  deleteCloudinaryAssets,
} from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { toCategorySlug } from "@/lib/project-categories";
import { purgeExpiredSoftDeletes } from "@/lib/purge";
import {
  saveAboutSchema,
  upsertTimelineItemSchema,
  type SaveAboutInput,
  type UpsertTimelineItemInput,
} from "@/lib/schemas/about";
import {
  changeEmailSchema,
  changePasswordSchema,
  deleteItemSchema,
  recheckLinkSchema,
  reorderItemsSchema,
  restoreItemSchema,
  retryRevalidationSchema,
  setPublishStateSchema,
  type ChangeEmailInput,
  type ChangePasswordInput,
  type DeleteItemInput,
  type RecheckLinkInput,
  type ReorderItemsInput,
  type RestoreItemInput,
  type RetryRevalidationInput,
  type SetPublishStateInput,
} from "@/lib/schemas/admin";
import { checkLiveUrl } from "@/lib/link-check";
import { upsertLinkSchema, type UpsertLinkInput } from "@/lib/schemas/link";
import {
  saveProfileSchema,
  saveResumeSchema,
  type SaveProfileInput,
  type SaveResumeInput,
} from "@/lib/schemas/profile";
import {
  upsertProjectCategorySchema,
  upsertProjectSchema,
  type UpsertProjectCategoryInput,
  type UpsertProjectInput,
} from "@/lib/schemas/project";
import { upsertSkillSchema, type UpsertSkillInput } from "@/lib/schemas/skill";

export type ActionResult<T = null> =
  | { ok: true; data: T; revalidationFailed?: boolean }
  | {
      ok: false;
      code:
        | "VALIDATION"
        | "UNAUTHENTICATED"
        | "FORBIDDEN"
        | "NOT_FOUND"
        | "CONFLICT"
        | "INTERNAL";
      message: string;
      fieldErrors?: Record<string, string>;
    };

function extractFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_root";
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

async function runAdminAction<TInput, TOutput>(
  actionName: string,
  schema: ZodType<TInput>,
  rawInput: unknown,
  handler: (input: TInput) => Promise<{
    data: TOutput;
    tags: string[];
    purge?: boolean;
  }>,
): Promise<ActionResult<TOutput>> {
  try {
    await requireAdminSession();

    const parsed = schema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        code: "VALIDATION",
        message: z.prettifyError(parsed.error),
        fieldErrors: extractFieldErrors(parsed.error),
      };
    }

    const result = await handler(parsed.data);

    if (result.purge !== false) {
      await purgeExpiredSoftDeletes();
    }

    const reval = revalidateContentTags(result.tags);
    return {
      ok: true,
      data: result.data,
      revalidationFailed: !reval.ok,
    };
  } catch (err) {
    if (err instanceof AuthError) {
      return { ok: false, code: err.code, message: err.message };
    }
    if (err instanceof ActionDomainError) {
      return {
        ok: false,
        code: err.code,
        message: err.message,
        fieldErrors: err.fieldErrors,
      };
    }

    console.error({ action: actionName, err });
    return {
      ok: false,
      code: "INTERNAL",
      message: "Couldn't save. Check your connection and try again.",
    };
  }
}

class ActionDomainError extends Error {
  readonly code: "NOT_FOUND" | "CONFLICT" | "VALIDATION";
  readonly fieldErrors?: Record<string, string>;

  constructor(
    code: "NOT_FOUND" | "CONFLICT" | "VALIDATION",
    message: string,
    fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export async function saveProfile(rawInput: SaveProfileInput) {
  return runAdminAction("saveProfile", saveProfileSchema, rawInput, async (input) => {
    const existing = await prisma.profile.findUnique({
      where: { id: "singleton" },
      select: { photoPublicId: true },
    });

    if (
      existing?.photoPublicId &&
      existing.photoPublicId !== (input.photoPublicId ?? null)
    ) {
      await deleteCloudinaryAsset(existing.photoPublicId, "image");
    }

    const profile = await prisma.profile.upsert({
      where: { id: "singleton" },
      update: {
        name: input.name,
        role: input.role,
        description: input.description ?? null,
        location: input.location ?? null,
        pronouns: input.pronouns ?? null,
        photoUrl: input.photoUrl ?? null,
        photoPublicId: input.photoPublicId ?? null,
        photoAlt: input.photoAlt ?? null,
        typingPhrases: input.typingPhrases,
        availabilityEnabled: input.availabilityEnabled,
        availabilityText: input.availabilityText ?? "Open to work",
      },
      create: {
        id: "singleton",
        name: input.name,
        role: input.role,
        description: input.description ?? null,
        location: input.location ?? null,
        pronouns: input.pronouns ?? null,
        photoUrl: input.photoUrl ?? null,
        photoPublicId: input.photoPublicId ?? null,
        photoAlt: input.photoAlt ?? null,
        typingPhrases: input.typingPhrases,
        availabilityEnabled: input.availabilityEnabled,
        availabilityText: input.availabilityText ?? "Open to work",
      },
    });

    return { data: profile, tags: [CACHE_TAGS.profile] };
  });
}

export async function saveResume(rawInput: SaveResumeInput) {
  return runAdminAction("saveResume", saveResumeSchema, rawInput, async (input) => {
    const existing = await prisma.profile.findUnique({
      where: { id: "singleton" },
      select: { resumePublicId: true },
    });

    if (
      existing?.resumePublicId &&
      existing.resumePublicId !== (input.publicId ?? null)
    ) {
      await deleteCloudinaryAsset(existing.resumePublicId, "raw");
    }

    const profile = await prisma.profile.update({
      where: { id: "singleton" },
      data: {
        resumePublicId: input.publicId ?? null,
        resumeUrl: input.url ?? null,
        resumeFileName: input.fileName ?? null,
        resumeSizeBytes: input.sizeBytes ?? null,
      },
    });

    return { data: profile, tags: [CACHE_TAGS.profile] };
  });
}

export async function saveAbout(rawInput: SaveAboutInput) {
  return runAdminAction("saveAbout", saveAboutSchema, rawInput, async (input) => {
    const existing = await prisma.about.findUnique({
      where: { id: "singleton" },
      select: { photoPublicId: true },
    });

    if (
      existing?.photoPublicId &&
      existing.photoPublicId !== (input.photoPublicId ?? null)
    ) {
      await deleteCloudinaryAsset(existing.photoPublicId, "image");
    }

    const about = await prisma.about.upsert({
      where: { id: "singleton" },
      update: {
        bio: input.bio,
        photoUrl: input.photoUrl ?? null,
        photoPublicId: input.photoPublicId ?? null,
        photoAlt: input.photoAlt ?? null,
      },
      create: {
        id: "singleton",
        bio: input.bio,
        photoUrl: input.photoUrl ?? null,
        photoPublicId: input.photoPublicId ?? null,
        photoAlt: input.photoAlt ?? null,
      },
    });

    return { data: about, tags: [CACHE_TAGS.about] };
  });
}

export async function upsertTimelineItem(rawInput: UpsertTimelineItemInput) {
  return runAdminAction(
    "upsertTimelineItem",
    upsertTimelineItemSchema,
    rawInput,
    async (input) => {
      if (input.id) {
        const updated = await prisma.timelineItem.update({
          where: { id: input.id, deletedAt: null },
          data: {
            period: input.period,
            title: input.title,
            detail: input.detail ?? null,
          },
        });
        return { data: updated, tags: [CACHE_TAGS.about] };
      }

      const last = await prisma.timelineItem.findFirst({
        where: { deletedAt: null },
        orderBy: { sortOrder: "desc" },
        select: { sortOrder: true },
      });

      const created = await prisma.timelineItem.create({
        data: {
          period: input.period,
          title: input.title,
          detail: input.detail ?? null,
          sortOrder: (last?.sortOrder ?? -1) + 1,
        },
      });

      return { data: created, tags: [CACHE_TAGS.about] };
    },
  );
}

export async function deleteTimelineItem(rawInput: DeleteItemInput) {
  return runAdminAction(
    "deleteTimelineItem",
    deleteItemSchema,
    rawInput,
    async ({ id }) => {
      const updated = await prisma.timelineItem.update({
        where: { id, deletedAt: null },
        data: { deletedAt: new Date() },
      });
      return { data: updated, tags: [CACHE_TAGS.about], purge: false };
    },
  );
}

export async function upsertProject(rawInput: UpsertProjectInput) {
  return runAdminAction("upsertProject", upsertProjectSchema, rawInput, async (input) => {
    const slugConflict = await prisma.project.findFirst({
      where: {
        slug: input.slug,
        ...(input.id ? { id: { not: input.id } } : {}),
      },
      select: { id: true },
    });

    if (slugConflict) {
      throw new ActionDomainError(
        "CONFLICT",
        `That slug is taken. Try ${input.slug}-2.`,
        { slug: `That slug is taken. Try ${input.slug}-2.` },
      );
    }

    const liveUrl = input.liveUrl ? input.liveUrl : null;
    const githubUrl = input.githubUrl ? input.githubUrl : null;

    let removedPublicIds: string[] = [];
    let oldSlug: string | null = null;

    if (input.id) {
      const existing = await prisma.project.findFirst({
        where: { id: input.id, deletedAt: null },
        select: { slug: true, images: { select: { publicId: true } } },
      });
      if (!existing) {
        throw new ActionDomainError("NOT_FOUND", "Project not found.");
      }
      oldSlug = existing.slug;
      const incomingIds = new Set(input.images.map((img) => img.publicId));
      removedPublicIds = existing.images
        .map((img) => img.publicId)
        .filter((pid) => !incomingIds.has(pid));
    }

    const project = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      if (input.id) {
        await tx.projectImage.deleteMany({ where: { projectId: input.id } });
        return tx.project.update({
          where: { id: input.id },
          data: {
            slug: input.slug,
            title: input.title,
            tagline: input.tagline,
            summary: input.summary,
            category: input.category,
            liveUrl,
            githubUrl,
            stack: input.stack,
            featured: input.featured,
            images: {
              create: input.images.map((img, index) => ({
                url: img.url,
                publicId: img.publicId,
                alt: img.alt,
                width: img.width,
                height: img.height,
                sortOrder: index,
              })),
            },
          },
          include: { images: { orderBy: { sortOrder: "asc" } } },
        });
      }

      const last = await tx.project.findFirst({
        where: { deletedAt: null },
        orderBy: { sortOrder: "desc" },
        select: { sortOrder: true },
      });

      return tx.project.create({
        data: {
          slug: input.slug,
          title: input.title,
          tagline: input.tagline,
          summary: input.summary,
          category: input.category,
          liveUrl,
          githubUrl,
          stack: input.stack,
          featured: input.featured,
          sortOrder: (last?.sortOrder ?? -1) + 1,
          status: PublishStatus.PUBLISHED,
          images: {
            create: input.images.map((img, index) => ({
              url: img.url,
              publicId: img.publicId,
              alt: img.alt,
              width: img.width,
              height: img.height,
              sortOrder: index,
            })),
          },
        },
        include: { images: { orderBy: { sortOrder: "asc" } } },
      });
    });

    if (removedPublicIds.length > 0) {
      await deleteCloudinaryAssets(
        removedPublicIds.map((publicId) => ({ publicId, resourceType: "image" })),
      );
    }

    const tags = [CACHE_TAGS.projects, projectSlugTag(project.slug)];
    if (oldSlug && oldSlug !== project.slug) {
      tags.push(projectSlugTag(oldSlug));
    }

    return { data: project, tags };
  });
}

export async function deleteProject(rawInput: DeleteItemInput) {
  return runAdminAction("deleteProject", deleteItemSchema, rawInput, async ({ id }) => {
    const project = await prisma.project.update({
      where: { id, deletedAt: null },
      data: { deletedAt: new Date() },
      select: { id: true, slug: true, deletedAt: true },
    });
    return {
      data: project,
      tags: [CACHE_TAGS.projects, projectSlugTag(project.slug)],
      purge: false,
    };
  });
}

export async function upsertSkill(rawInput: UpsertSkillInput) {
  return runAdminAction("upsertSkill", upsertSkillSchema, rawInput, async (input) => {
    const duplicate = await prisma.skill.findFirst({
      where: {
        name: { equals: input.name, mode: "insensitive" },
        deletedAt: null,
        ...(input.id ? { id: { not: input.id } } : {}),
      },
      select: { id: true },
    });

    if (duplicate) {
      throw new ActionDomainError(
        "CONFLICT",
        "That skill is already on the list.",
        { name: "That skill is already on the list." },
      );
    }

    if (input.id) {
      const updated = await prisma.skill.update({
        where: { id: input.id, deletedAt: null },
        data: { name: input.name },
      });
      return { data: updated, tags: [CACHE_TAGS.skills] };
    }

    const last = await prisma.skill.findFirst({
      where: { deletedAt: null },
      orderBy: { sortOrder: "desc" },
      select: { sortOrder: true },
    });

    const created = await prisma.skill.create({
      data: {
        name: input.name,
        sortOrder: (last?.sortOrder ?? -1) + 1,
        status: PublishStatus.PUBLISHED,
      },
    });

    return { data: created, tags: [CACHE_TAGS.skills] };
  });
}

export async function deleteSkill(rawInput: DeleteItemInput) {
  return runAdminAction("deleteSkill", deleteItemSchema, rawInput, async ({ id }) => {
    const deleted = await prisma.skill.update({
      where: { id, deletedAt: null },
      data: { deletedAt: new Date() },
    });
    return { data: deleted, tags: [CACHE_TAGS.skills], purge: false };
  });
}

export async function upsertLink(rawInput: UpsertLinkInput) {
  return runAdminAction("upsertLink", upsertLinkSchema, rawInput, async (input) => {
    const existingPlatform = await prisma.socialLink.findFirst({
      where: {
        platform: input.platform,
        deletedAt: null,
        ...(input.id ? { id: { not: input.id } } : {}),
      },
      select: { id: true },
    });

    if (existingPlatform) {
      throw new ActionDomainError(
        "CONFLICT",
        "A link for that platform already exists.",
        { platform: "A link for that platform already exists." },
      );
    }

    const status = input.visible ? PublishStatus.PUBLISHED : PublishStatus.DRAFT;

    if (input.id) {
      const updated = await prisma.socialLink.update({
        where: { id: input.id, deletedAt: null },
        data: {
          platform: input.platform,
          url: input.url,
          handle: input.handle,
          status,
        },
      });
      return { data: updated, tags: [CACHE_TAGS.links] };
    }

    const last = await prisma.socialLink.findFirst({
      where: { deletedAt: null },
      orderBy: { sortOrder: "desc" },
      select: { sortOrder: true },
    });

    const created = await prisma.socialLink.create({
      data: {
        platform: input.platform,
        url: input.url,
        handle: input.handle,
        status,
        sortOrder: (last?.sortOrder ?? -1) + 1,
      },
    });

    return { data: created, tags: [CACHE_TAGS.links] };
  });
}

export async function deleteLink(rawInput: DeleteItemInput) {
  return runAdminAction("deleteLink", deleteItemSchema, rawInput, async ({ id }) => {
    const deleted = await prisma.socialLink.update({
      where: { id, deletedAt: null },
      data: { deletedAt: new Date() },
    });
    return { data: deleted, tags: [CACHE_TAGS.links], purge: false };
  });
}

export async function restoreItem(rawInput: RestoreItemInput) {
  return runAdminAction<RestoreItemInput, { id: string }>(
    "restoreItem",
    restoreItemSchema,
    rawInput,
    async ({ entity, id }) => {
      switch (entity) {
        case "project": {
          const restored = await prisma.project.update({
            where: { id },
            data: { deletedAt: null },
            select: { id: true, slug: true },
          });
          return {
            data: { id: restored.id },
            tags: [CACHE_TAGS.projects, projectSlugTag(restored.slug)],
            purge: false,
          };
        }
        case "skill": {
          const restored = await prisma.skill.update({
            where: { id },
            data: { deletedAt: null },
            select: { id: true },
          });
          return {
            data: { id: restored.id },
            tags: [CACHE_TAGS.skills],
            purge: false,
          };
        }
        case "link": {
          const restored = await prisma.socialLink.update({
            where: { id },
            data: { deletedAt: null },
            select: { id: true },
          });
          return {
            data: { id: restored.id },
            tags: [CACHE_TAGS.links],
            purge: false,
          };
        }
        case "timeline": {
          const restored = await prisma.timelineItem.update({
            where: { id },
            data: { deletedAt: null },
            select: { id: true },
          });
          return {
            data: { id: restored.id },
            tags: [CACHE_TAGS.about],
            purge: false,
          };
        }
      }
    },
  );
}

export async function reorderItems(rawInput: ReorderItemsInput) {
  return runAdminAction<ReorderItemsInput, { count: number }>(
    "reorderItems",
    reorderItemsSchema,
    rawInput,
    async ({ entity, ids }) => {
      await prisma.$transaction(
        ids.map((id, index) => {
          switch (entity) {
            case "project":
              return prisma.project.update({
                where: { id, deletedAt: null },
                data: { sortOrder: index },
              });
            case "skill":
              return prisma.skill.update({
                where: { id, deletedAt: null },
                data: { sortOrder: index },
              });
            case "link":
              return prisma.socialLink.update({
                where: { id, deletedAt: null },
                data: { sortOrder: index },
              });
            case "projectCategory":
              return prisma.projectCategory.update({
                where: { id },
                data: { sortOrder: index },
              });
          }
        }),
      );

      const tag =
        entity === "project" || entity === "projectCategory"
          ? CACHE_TAGS.projects
          : entity === "skill"
            ? CACHE_TAGS.skills
            : CACHE_TAGS.links;

      return { data: { count: ids.length }, tags: [tag] };
    },
  );
}

export async function upsertProjectCategory(rawInput: UpsertProjectCategoryInput) {
  return runAdminAction(
    "upsertProjectCategory",
    upsertProjectCategorySchema,
    rawInput,
    async (input) => {
      const label = input.label.trim();

      if (input.id) {
        const existing = await prisma.projectCategory.findUnique({
          where: { id: input.id },
          select: { id: true },
        });
        if (!existing) {
          throw new ActionDomainError("NOT_FOUND", "Project filter not found.");
        }

        const duplicateLabel = await prisma.projectCategory.findFirst({
          where: {
            id: { not: input.id },
            label: { equals: label, mode: "insensitive" },
          },
          select: { id: true },
        });
        if (duplicateLabel) {
          throw new ActionDomainError(
            "CONFLICT",
            "That filter label already exists.",
            { label: "That filter label already exists." },
          );
        }

        const updated = await prisma.projectCategory.update({
          where: { id: input.id },
          data: { label },
        });

        return { data: updated, tags: [CACHE_TAGS.projects], purge: false };
      }

      const slug = toCategorySlug(label);
      if (!slug) {
        throw new ActionDomainError(
          "VALIDATION",
          "Use letters or numbers in the filter label.",
          { label: "Use letters or numbers in the filter label." },
        );
      }

      const conflict = await prisma.projectCategory.findFirst({
        where: {
          OR: [
            { slug },
            { label: { equals: label, mode: "insensitive" } },
          ],
        },
        select: { id: true },
      });
      if (conflict) {
        throw new ActionDomainError(
          "CONFLICT",
          "That filter already exists.",
          { label: "That filter already exists." },
        );
      }

      const last = await prisma.projectCategory.findFirst({
        orderBy: { sortOrder: "desc" },
        select: { sortOrder: true },
      });

      const created = await prisma.projectCategory.create({
        data: {
          slug,
          label,
          sortOrder: (last?.sortOrder ?? -1) + 1,
        },
      });

      return { data: created, tags: [CACHE_TAGS.projects], purge: false };
    },
  );
}

export async function deleteProjectCategory(rawInput: DeleteItemInput) {
  return runAdminAction(
    "deleteProjectCategory",
    deleteItemSchema,
    rawInput,
    async ({ id }) => {
      const existing = await prisma.projectCategory.findUnique({
        where: { id },
        select: { id: true, slug: true },
      });
      if (!existing) {
        throw new ActionDomainError("NOT_FOUND", "Project filter not found.");
      }

      const inUseCount = await prisma.project.count({
        where: { category: existing.slug, deletedAt: null },
      });
      if (inUseCount > 0) {
        throw new ActionDomainError(
          "CONFLICT",
          `Move or re-categorize the ${inUseCount} project(s) using this filter before deleting it.`,
        );
      }

      await prisma.projectCategory.delete({ where: { id } });

      return { data: { id }, tags: [CACHE_TAGS.projects], purge: false };
    },
  );
}

export async function setPublishState(rawInput: SetPublishStateInput) {
  return runAdminAction<SetPublishStateInput, { id: string; status: PublishStatus }>(
    "setPublishState",
    setPublishStateSchema,
    rawInput,
    async ({ entity, id, published }) => {
      const status = published ? PublishStatus.PUBLISHED : PublishStatus.DRAFT;

      switch (entity) {
        case "project": {
          const updated = await prisma.project.update({
            where: { id, deletedAt: null },
            data: { status },
            select: { id: true, slug: true, status: true },
          });
          return {
            data: { id: updated.id, status: updated.status },
            tags: [CACHE_TAGS.projects, projectSlugTag(updated.slug)],
          };
        }
        case "skill": {
          const updated = await prisma.skill.update({
            where: { id, deletedAt: null },
            data: { status },
            select: { id: true, status: true },
          });
          return {
            data: { id: updated.id, status: updated.status },
            tags: [CACHE_TAGS.skills],
          };
        }
        case "link": {
          const updated = await prisma.socialLink.update({
            where: { id, deletedAt: null },
            data: { status },
            select: { id: true, status: true },
          });
          return {
            data: { id: updated.id, status: updated.status },
            tags: [CACHE_TAGS.links],
          };
        }
      }
    },
  );
}

export async function recheckLink(rawInput: RecheckLinkInput) {
  return runAdminAction(
    "recheckLink",
    recheckLinkSchema,
    rawInput,
    async ({ projectId }) => {
      const project = await prisma.project.findFirst({
        where: { id: projectId, deletedAt: null },
        select: { id: true, slug: true, liveUrl: true },
      });

      if (!project) {
        throw new ActionDomainError("NOT_FOUND", "Project not found.");
      }

      if (!project.liveUrl) {
        throw new ActionDomainError(
          "VALIDATION",
          "Add a Live URL before checking.",
          { liveUrl: "Add a Live URL before checking." },
        );
      }

      const result = await checkLiveUrl(project.liveUrl);
      const updated = await prisma.project.update({
        where: { id: project.id },
        data: {
          proofStatus: result.status,
          proofCheckedAt: result.checkedAt,
          proofHttpStatus: result.httpStatus,
        },
        select: {
          id: true,
          proofStatus: true,
          proofCheckedAt: true,
          proofHttpStatus: true,
        },
      });

      return {
        data: updated,
        tags: [CACHE_TAGS.projects, projectSlugTag(project.slug)],
      };
    },
  );
}

export async function retryRevalidation(
  rawInput: RetryRevalidationInput,
): Promise<ActionResult<{ refreshed: true }>> {
  try {
    await requireAdminSession();

    const parsed = retryRevalidationSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        code: "VALIDATION",
        message: z.prettifyError(parsed.error),
        fieldErrors: extractFieldErrors(parsed.error),
      };
    }

    const { scope, slug } = parsed.data;
    const tags =
      scope === "all"
        ? Object.values(CACHE_TAGS)
        : [CACHE_TAGS[scope], ...(slug ? [projectSlugTag(slug)] : [])];

    const reval = revalidateContentTags(tags);
    if (!reval.ok) {
      return {
        ok: false,
        code: "INTERNAL",
        message: "Couldn't refresh the live site. Try again.",
      };
    }

    return { ok: true, data: { refreshed: true } };
  } catch (err) {
    if (err instanceof AuthError) {
      return { ok: false, code: err.code, message: err.message };
    }
    console.error({ action: "retryRevalidation", err });
    return {
      ok: false,
      code: "INTERNAL",
      message: "Couldn't refresh the live site. Try again.",
    };
  }
}

export async function changeAdminEmail(
  rawInput: ChangeEmailInput,
): Promise<ActionResult<{ email: string }>> {
  try {
    const admin = await requireAdminSession();

    const parsed = changeEmailSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        code: "VALIDATION",
        message: z.prettifyError(parsed.error),
        fieldErrors: extractFieldErrors(parsed.error),
      };
    }

    const { newEmail, currentPassword } = parsed.data;
    const normalizedEmail = newEmail.toLowerCase();

    const account = await prisma.account.findFirst({
      where: { userId: admin.id, providerId: "credential" },
      select: { password: true },
    });

    if (!account?.password) {
      return {
        ok: false,
        code: "VALIDATION",
        message: "Password sign-in is not set up for this account.",
        fieldErrors: {
          currentPassword: "Password sign-in is not set up for this account.",
        },
      };
    }

    const validPassword = await verifyPassword({
      hash: account.password,
      password: currentPassword,
    });
    if (!validPassword) {
      return {
        ok: false,
        code: "VALIDATION",
        message: "Current password is incorrect.",
        fieldErrors: { currentPassword: "Current password is incorrect." },
      };
    }

    const conflict = await prisma.user.findFirst({
      where: { email: normalizedEmail, id: { not: admin.id } },
      select: { id: true },
    });
    if (conflict) {
      return {
        ok: false,
        code: "CONFLICT",
        message: "That email is already in use.",
        fieldErrors: { newEmail: "That email is already in use." },
      };
    }

    const updated = await prisma.user.update({
      where: { id: admin.id },
      data: { email: normalizedEmail },
      select: { email: true },
    });

    return { ok: true, data: { email: updated.email } };
  } catch (err) {
    if (err instanceof AuthError) {
      return { ok: false, code: err.code, message: err.message };
    }
    console.error({ action: "changeAdminEmail", err });
    return {
      ok: false,
      code: "INTERNAL",
      message: "Couldn't update email. Try again.",
    };
  }
}

export async function changeAdminPassword(
  rawInput: ChangePasswordInput,
): Promise<ActionResult<{ updated: true }>> {
  try {
    const admin = await requireAdminSession();

    const parsed = changePasswordSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        ok: false,
        code: "VALIDATION",
        message: z.prettifyError(parsed.error),
        fieldErrors: extractFieldErrors(parsed.error),
      };
    }

    const { currentPassword, newPassword } = parsed.data;

    const account = await prisma.account.findFirst({
      where: { userId: admin.id, providerId: "credential" },
      select: { id: true, password: true },
    });

    if (!account?.password) {
      return {
        ok: false,
        code: "VALIDATION",
        message: "Password sign-in is not set up for this account.",
        fieldErrors: {
          currentPassword: "Password sign-in is not set up for this account.",
        },
      };
    }

    const validPassword = await verifyPassword({
      hash: account.password,
      password: currentPassword,
    });
    if (!validPassword) {
      return {
        ok: false,
        code: "VALIDATION",
        message: "Current password is incorrect.",
        fieldErrors: { currentPassword: "Current password is incorrect." },
      };
    }

    const newHash = await hashPassword(newPassword);
    await prisma.account.update({
      where: { id: account.id },
      data: { password: newHash },
    });

    return { ok: true, data: { updated: true } };
  } catch (err) {
    if (err instanceof AuthError) {
      return { ok: false, code: err.code, message: err.message };
    }
    console.error({ action: "changeAdminPassword", err });
    return {
      ok: false,
      code: "INTERNAL",
      message: "Couldn't update password. Try again.",
    };
  }
}
