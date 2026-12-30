"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { updateDeveloperRoleSchema } from "@/lib/schemas/developer-roles/developer-role";
import { updateDeveloperRole } from "@/services/developer-roles/developer-roles.service";
import type { ActionResult } from "@/types/action.types";

export async function updateDeveloperRoleAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string; slug: string }>> {
  try {
    await requireAdminApi();
    const parsed = updateDeveloperRoleSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted role fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const updated = await updateDeveloperRole(parsed.data);
    updateTag(CACHE_TAGS.developerRoles);
    updateTag(CACHE_TAGS.skills);
    updateTag(CACHE_TAGS.projects);
    return { ok: true, data: updated };
  } catch (err: unknown) {
    return toActionError(err, "updateDeveloperRoleAction");
  }
}
