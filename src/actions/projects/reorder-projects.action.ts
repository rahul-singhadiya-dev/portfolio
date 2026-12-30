"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { reorderProjectsSchema } from "@/lib/schemas/projects/project";
import { reorderProjects } from "@/services/projects/projects.service";
import type { ActionResult } from "@/types/action.types";

export async function reorderProjectsAction(
  rawInput: unknown,
): Promise<ActionResult<{ reordered: true }>> {
  try {
    await requireAdminApi();
    const parsed = reorderProjectsSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Invalid project order.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    await reorderProjects(parsed.data.orderedIds);
    updateTag(CACHE_TAGS.projects);
    return { ok: true, data: { reordered: true } };
  } catch (err: unknown) {
    return toActionError(err, "reorderProjectsAction");
  }
}
