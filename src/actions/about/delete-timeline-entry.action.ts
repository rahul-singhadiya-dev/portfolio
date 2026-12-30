"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { LIMITS } from "@/constants/limits";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { deleteTimelineEntry } from "@/services/about/about.service";
import type { ActionResult } from "@/types/action.types";

const idSchema = z.string().trim().min(1).max(LIMITS.idMaxLength);

export async function deleteTimelineEntryAction(
  rawId: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = idSchema.safeParse(rawId);
    if (!parsed.success) {
      throw new AppError(400, "VALIDATION", "Invalid timeline entry ID.");
    }

    const deleted = await deleteTimelineEntry(parsed.data);
    updateTag(CACHE_TAGS.about);
    return { ok: true, data: deleted };
  } catch (err: unknown) {
    return toActionError(err, "deleteTimelineEntryAction");
  }
}
