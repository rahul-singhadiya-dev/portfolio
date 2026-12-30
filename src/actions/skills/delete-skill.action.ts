"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { LIMITS } from "@/constants/limits";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { deleteSkill } from "@/services/skills/skills.service";
import type { ActionResult } from "@/types/action.types";

const idSchema = z.string().trim().min(1).max(LIMITS.idMaxLength);

export async function deleteSkillAction(
  rawId: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = idSchema.safeParse(rawId);
    if (!parsed.success) {
      throw new AppError(400, "VALIDATION", "Invalid skill ID.");
    }

    const deleted = await deleteSkill(parsed.data);
    updateTag(CACHE_TAGS.skills);
    updateTag(CACHE_TAGS.projects);
    return { ok: true, data: deleted };
  } catch (err: unknown) {
    return toActionError(err, "deleteSkillAction");
  }
}
