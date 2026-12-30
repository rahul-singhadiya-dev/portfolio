"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { timelineEntryInputSchema } from "@/lib/schemas/about/timeline-entry";
import { createTimelineEntry } from "@/services/about/about.service";
import type { ActionResult } from "@/types/action.types";

export async function createTimelineEntryAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = timelineEntryInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted timeline fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const created = await createTimelineEntry(parsed.data);
    updateTag(CACHE_TAGS.about);
    return { ok: true, data: created };
  } catch (err: unknown) {
    return toActionError(err, "createTimelineEntryAction");
  }
}
