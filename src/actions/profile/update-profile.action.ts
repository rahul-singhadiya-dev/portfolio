"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { updateProfileSchema } from "@/lib/schemas/profile/profile";
import { updateProfile } from "@/services/profile/profile.service";
import type { ActionResult } from "@/types/action.types";

export async function updateProfileAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = updateProfileSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted profile fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const saved = await updateProfile(parsed.data);
    updateTag(CACHE_TAGS.profile);
    return { ok: true, data: saved };
  } catch (err: unknown) {
    return toActionError(err, "updateProfileAction");
  }
}
