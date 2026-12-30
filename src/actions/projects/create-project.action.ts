"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { projectInputSchema } from "@/lib/schemas/projects/project";
import { createProject } from "@/services/projects/projects.service";
import type { ActionResult } from "@/types/action.types";

export async function createProjectAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string; slug: string }>> {
  try {
    await requireAdminApi();
    const parsed = projectInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted project fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const created = await createProject(parsed.data);
    updateTag(CACHE_TAGS.projects);
    updateTag(CACHE_TAGS.project(created.slug));
    updateTag(CACHE_TAGS.developerRoles);
    return { ok: true, data: created };
  } catch (err: unknown) {
    return toActionError(err, "createProjectAction");
  }
}
