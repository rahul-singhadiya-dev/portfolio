import { z } from "zod";
import { LIMITS } from "@/constants/limits";

const MIN_YEAR = 1990;
const MAX_YEAR = 2100;

export const educationInputSchema = z
  .object({
    institution: z.string().trim().min(1).max(LIMITS.titleMaxLength),
    qualification: z.string().trim().min(1).max(LIMITS.titleMaxLength),
    startYear: z.number().int().min(MIN_YEAR).max(MAX_YEAR),
    endYear: z.number().int().min(MIN_YEAR).max(MAX_YEAR).nullable().optional(),
    description: z.string().trim().max(LIMITS.summaryMaxLength).nullable().optional(),
    sortOrder: z.number().int().min(0).max(1000).optional(),
  })
  .strict()
  .refine(
    (data) => data.endYear == null || data.endYear >= data.startYear,
    {
      message: "End year must be on or after start year.",
      path: ["endYear"],
    },
  );

export const updateEducationSchema = educationInputSchema.extend({
  id: z.string().trim().min(1).max(LIMITS.idMaxLength),
});

export type EducationInput = z.infer<typeof educationInputSchema>;
export type UpdateEducationInput = z.infer<typeof updateEducationSchema>;
