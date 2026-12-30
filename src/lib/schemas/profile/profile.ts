import { z } from "zod";
import { LIMITS } from "@/constants/limits";

export const availabilityStatusSchema = z.enum([
  "OPEN_TO_WORK",
  "INTERVIEWING",
  "NOT_AVAILABLE",
]);

const httpUrlSchema = z
  .string()
  .trim()
  .max(LIMITS.urlMaxLength)
  .url()
  .refine(
    (value) => value.startsWith("https://") || value.startsWith("http://"),
    "URL must start with https:// or http://",
  );

export const updateProfileSchema = z
  .object({
    fullName: z.string().trim().min(1).max(LIMITS.nameMaxLength),
    photoUrl: httpUrlSchema.nullable().optional(),
    photoPublicId: z.string().trim().max(255).nullable().optional(),
    location: z.string().trim().min(1).max(LIMITS.locationMaxLength),
    email: z.string().trim().toLowerCase().email().max(LIMITS.emailMaxLength),
    pronouns: z.string().trim().max(LIMITS.pronounsMaxLength).nullable().optional(),
    description: z.string().trim().min(1).max(LIMITS.summaryMaxLength),
    cyclingPhrases: z
      .array(z.string().trim().min(1).max(LIMITS.phraseMaxLength))
      .max(LIMITS.maxCyclingPhrases),
    availability: availabilityStatusSchema,
    availabilityLabel: z.string().trim().min(1).max(LIMITS.labelMaxLength),
  })
  .strict();

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type AvailabilityStatusValue = z.infer<typeof availabilityStatusSchema>;
