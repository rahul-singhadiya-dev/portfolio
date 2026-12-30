import { z } from "zod";
import { LIMITS } from "@/constants/limits";

export const skillInputSchema = z
  .object({
    name: z.string().trim().min(1).max(LIMITS.nameMaxLength),
    iconKey: z.string().trim().max(LIMITS.labelMaxLength).nullable().optional(),
    sortOrder: z.number().int().min(0).max(1000).optional(),
    isVisible: z.boolean().optional(),
    developerRoleIds: z
      .array(z.string().trim().min(1).max(LIMITS.idMaxLength))
      .max(LIMITS.maxListItems)
      .default([]),
  })
  .strict();

export const updateSkillSchema = skillInputSchema.extend({
  id: z.string().trim().min(1).max(LIMITS.idMaxLength),
});

export type SkillInput = z.infer<typeof skillInputSchema>;
export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;
