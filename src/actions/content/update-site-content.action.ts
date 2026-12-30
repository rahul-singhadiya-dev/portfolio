"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { updateSiteContentSchema } from "@/lib/schemas/content/site-content";
import { updateSiteContent } from "@/services/content/content.service";
import type { ActionResult } from "@/types/action.types";

export async function updateSiteContentAction(
  rawInput: unknown,
): Promise<ActionResult<{ updatedCount: number }>> {
  try {
    await requireAdminApi();
    const parsed = updateSiteContentSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted content fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const result = await updateSiteContent(parsed.data);
    updateTag(CACHE_TAGS.siteContent);
    return { ok: true, data: result };
  } catch (err: unknown) {
    return toActionError(err, "updateSiteContentAction");
  }
}
