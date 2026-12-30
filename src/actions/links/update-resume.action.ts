"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { updateResumeSchema } from "@/lib/schemas/links/resume";
import { updateResume } from "@/services/links/links.service";
import type { ActionResult } from "@/types/action.types";

export async function updateResumeAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string; fileName: string }>> {
  try {
    await requireAdminApi();
    const parsed = updateResumeSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the resume upload details.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const saved = await updateResume(parsed.data);
    updateTag(CACHE_TAGS.resume);
    return { ok: true, data: saved };
  } catch (err: unknown) {
    return toActionError(err, "updateResumeAction");
  }
}
