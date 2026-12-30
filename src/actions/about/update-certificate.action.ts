"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { updateCertificateSchema } from "@/lib/schemas/about/certificate";
import { updateCertificate } from "@/services/about/about.service";
import type { ActionResult } from "@/types/action.types";

export async function updateCertificateAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = updateCertificateSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted certificate fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const updated = await updateCertificate(parsed.data);
    updateTag(CACHE_TAGS.about);
    return { ok: true, data: updated };
  } catch (err: unknown) {
    return toActionError(err, "updateCertificateAction");
  }
}
