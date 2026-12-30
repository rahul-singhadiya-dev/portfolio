"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { LIMITS } from "@/constants/limits";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { deleteSocialLink } from "@/services/links/links.service";
import type { ActionResult } from "@/types/action.types";

const idSchema = z.string().trim().min(1).max(LIMITS.idMaxLength);

export async function deleteSocialLinkAction(
  rawId: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = idSchema.safeParse(rawId);
    if (!parsed.success) {
      throw new AppError(400, "VALIDATION", "Invalid social link ID.");
    }

    const deleted = await deleteSocialLink(parsed.data);
    updateTag(CACHE_TAGS.socialLinks);
    return { ok: true, data: deleted };
  } catch (err: unknown) {
    return toActionError(err, "deleteSocialLinkAction");
  }
}
