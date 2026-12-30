"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { LIMITS } from "@/constants/limits";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { deleteProject } from "@/services/projects/projects.service";
import type { ActionResult } from "@/types/action.types";

const idSchema = z.string().trim().min(1).max(LIMITS.idMaxLength);

export async function deleteProjectAction(
  rawId: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = idSchema.safeParse(rawId);
    if (!parsed.success) {
      throw new AppError(400, "VALIDATION", "Invalid project ID.");
    }

    const deleted = await deleteProject(parsed.data);
    updateTag(CACHE_TAGS.projects);
    updateTag(CACHE_TAGS.project(deleted.slug));
    updateTag(CACHE_TAGS.developerRoles);
    updateTag(CACHE_TAGS.about);
    return { ok: true, data: { id: deleted.id } };
  } catch (err: unknown) {
    return toActionError(err, "deleteProjectAction");
  }
}
