import { z } from "zod";

export const upsertSkillSchema = z.object({
  id: z.string().trim().min(1).optional(),
  name: z
    .string()
    .trim()
    .min(1, "Enter a skill name.")
    .max(50, "Keep the skill name under 50 characters."),
});

export type UpsertSkillInput = z.infer<typeof upsertSkillSchema>;
