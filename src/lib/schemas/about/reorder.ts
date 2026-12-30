import { z } from "zod";
import { LIMITS } from "@/constants/limits";

export const aboutListTypeSchema = z.enum([
  "education",
  "timeline",
  "certificates",
]);

export const reorderAboutEntriesSchema = z
  .object({
    list: aboutListTypeSchema,
    orderedIds: z
      .array(z.string().trim().min(1).max(LIMITS.idMaxLength))
      .min(1)
      .max(LIMITS.maxListItems)
      .refine((ids) => new Set(ids).size === ids.length, "Duplicate IDs are not allowed."),
  })
  .strict();

export type ReorderAboutEntriesInput = z.infer<typeof reorderAboutEntriesSchema>;
