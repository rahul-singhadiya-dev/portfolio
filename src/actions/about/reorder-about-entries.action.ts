"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { reorderAboutEntriesSchema } from "@/lib/schemas/about/reorder";
import { reorderAboutEntries } from "@/services/about/about.service";
import type { ActionResult } from "@/types/action.types";

export async function reorderAboutEntriesAction(
  rawInput: unknown,
): Promise<ActionResult<{ reordered: true }>> {
  try {
    await requireAdminApi();
    const parsed = reorderAboutEntriesSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Invalid order.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    await reorderAboutEntries(parsed.data);
    updateTag(CACHE_TAGS.about);
    return { ok: true, data: { reordered: true } };
  } catch (err: unknown) {
    return toActionError(err, "reorderAboutEntriesAction");
  }
}
