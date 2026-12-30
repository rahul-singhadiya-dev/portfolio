"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { updateEducationSchema } from "@/lib/schemas/about/education";
import { updateEducation } from "@/services/about/about.service";
import type { ActionResult } from "@/types/action.types";

export async function updateEducationAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = updateEducationSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted education fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const updated = await updateEducation(parsed.data);
    updateTag(CACHE_TAGS.about);
    return { ok: true, data: updated };
  } catch (err: unknown) {
    return toActionError(err, "updateEducationAction");
  }
}
