"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { AppError } from "@/lib/api/response";
import { toActionError } from "@/lib/auth/action-error";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { skillInputSchema } from "@/lib/schemas/skills/skill";
import { createSkill } from "@/services/skills/skills.service";
import type { ActionResult } from "@/types/action.types";

export async function createSkillAction(
  rawInput: unknown,
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminApi();
    const parsed = skillInputSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new AppError(
        400,
        "VALIDATION",
        "Check the highlighted skill fields.",
        z.flattenError(parsed.error).fieldErrors as Record<string, string[] | undefined>,
      );
    }

    const created = await createSkill(parsed.data);
    updateTag(CACHE_TAGS.skills);
    updateTag(CACHE_TAGS.projects);
    return { ok: true, data: created };
  } catch (err: unknown) {
    return toActionError(err, "createSkillAction");
  }
}
