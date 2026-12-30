"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { reorderDeveloperRolesSchema } from "@/lib/schemas/developer-roles/developer-role";
import { reorderDeveloperRoles } from "@/services/developer-roles/developer-roles.service";
import type { ActionResult } from "@/types/action.types";

export async function reorderDeveloperRolesAction(
  rawInput: unknown,
): Promise<ActionResult<{ reordered: true }>> {
  try {
    await requireAdminApi();
    const parsed = reorderDeveloperRolesSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Invalid role order.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    await reorderDeveloperRoles(parsed.data.orderedIds);
    updateTag(CACHE_TAGS.developerRoles);
    return { ok: true, data: { reordered: true } };
  } catch (err: unknown) {
    return toActionError(err, "reorderDeveloperRolesAction");
  }
}
