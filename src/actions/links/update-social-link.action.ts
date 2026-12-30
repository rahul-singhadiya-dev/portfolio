"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { updateSocialLinkSchema } from "@/lib/schemas/links/social-link";
import { updateSocialLink } from "@/services/links/links.service";
import type { ActionResult } from "@/types/action.types";

export async function updateSocialLinkAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = updateSocialLinkSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted link fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const updated = await updateSocialLink(parsed.data);
    updateTag(CACHE_TAGS.socialLinks);
    return { ok: true, data: updated };
  } catch (err: unknown) {
    return toActionError(err, "updateSocialLinkAction");
  }
}
