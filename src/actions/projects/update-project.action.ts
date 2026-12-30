"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { updateProjectSchema } from "@/lib/schemas/projects/project";
import { updateProject } from "@/services/projects/projects.service";
import type { ActionResult } from "@/types/action.types";

export async function updateProjectAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string; slug: string }>> {
  try {
    await requireAdminApi();
    const parsed = updateProjectSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted project fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const { updated, previousSlug } = await updateProject(parsed.data);
    updateTag(CACHE_TAGS.projects);
    updateTag(CACHE_TAGS.project(updated.slug));
    if (previousSlug !== updated.slug) {
      updateTag(CACHE_TAGS.project(previousSlug));
    }
    updateTag(CACHE_TAGS.developerRoles);
    updateTag(CACHE_TAGS.about);
    return { ok: true, data: updated };
  } catch (err: unknown) {
    return toActionError(err, "updateProjectAction");
  }
}
