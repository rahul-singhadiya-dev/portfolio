import { z } from "zod";
import { LIMITS } from "@/constants/limits";

export const roleSlugSchema = z
  .string()
  .trim()
  .min(1)
  .max(LIMITS.roleSlugMaxLength)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only.");

export const developerRoleInputSchema = z
  .object({
    name: z.string().trim().min(1).max(LIMITS.nameMaxLength),
    slug: roleSlugSchema,
    summary: z.string().trim().min(1).max(LIMITS.summaryMaxLength),
    sortOrder: z.number().int().min(0).max(1000).optional(),
    isVisible: z.boolean().optional(),
  })
  .strict();

export const updateDeveloperRoleSchema = developerRoleInputSchema.extend({
  id: z.string().trim().min(1).max(LIMITS.idMaxLength),
});

export const reorderDeveloperRolesSchema = z
  .object({
    orderedIds: z
      .array(z.string().trim().min(1).max(LIMITS.idMaxLength))
      .min(1)
      .max(LIMITS.maxListItems)
      .refine((ids) => new Set(ids).size === ids.length, "Duplicate IDs are not allowed."),
  })
  .strict();

export type DeveloperRoleInput = z.infer<typeof developerRoleInputSchema>;
export type UpdateDeveloperRoleInput = z.infer<typeof updateDeveloperRoleSchema>;
