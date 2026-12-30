"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { socialLinkInputSchema } from "@/lib/schemas/links/social-link";
import { createSocialLink } from "@/services/links/links.service";
import type { ActionResult } from "@/types/action.types";

export async function createSocialLinkAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = socialLinkInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted link fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const created = await createSocialLink(parsed.data);
    updateTag(CACHE_TAGS.socialLinks);
    return { ok: true, data: created };
  } catch (err: unknown) {
    return toActionError(err, "createSocialLinkAction");
  }
}
