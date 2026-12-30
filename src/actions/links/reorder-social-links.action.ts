"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { reorderSocialLinksSchema } from "@/lib/schemas/links/social-link";
import { reorderSocialLinks } from "@/services/links/links.service";
import type { ActionResult } from "@/types/action.types";

export async function reorderSocialLinksAction(
  rawInput: unknown,
): Promise<ActionResult<{ reordered: true }>> {
  try {
    await requireAdminApi();
    const parsed = reorderSocialLinksSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Invalid link order.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    await reorderSocialLinks(parsed.data.orderedIds);
    updateTag(CACHE_TAGS.socialLinks);
    return { ok: true, data: { reordered: true } };
  } catch (err: unknown) {
    return toActionError(err, "reorderSocialLinksAction");
  }
}
