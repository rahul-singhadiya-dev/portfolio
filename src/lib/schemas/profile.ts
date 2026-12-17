import { z } from "zod";

const httpsUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL.")
  .refine((val) => val.startsWith("https://"), "Enter a full link starting with https://");

export const saveProfileSchema = z
  .object({
    name: z.string().trim().min(1, "Enter a name.").max(100, "Keep the name under 100 characters."),
    role: z.string().trim().min(1, "Enter a role.").max(160, "Keep the roles under 160 characters."),
    description: z
      .string()
      .trim()
      .max(200, "Keep the description under 200 characters.")
      .optional()
      .nullable(),
    location: z.string().trim().max(100).optional().nullable(),
    pronouns: z.string().trim().max(50).optional().nullable(),
    photoUrl: httpsUrlSchema.optional().nullable(),
    photoPublicId: z.string().trim().min(1).max(255).optional().nullable(),
    photoAlt: z.string().trim().max(200).optional().nullable(),
    typingPhrases: z
      .array(
        z
          .string()
          .trim()
          .min(1, "Enter a phrase or remove the empty row.")
          .max(30, "Keep each phrase under 30 characters."),
      )
      .max(6, "Add at most 6 typing phrases."),
    availabilityEnabled: z.boolean(),
    availabilityText: z.string().trim().max(60).optional().nullable(),
  })
  .refine(
    (data) => !data.photoUrl || (Boolean(data.photoAlt) && data.photoAlt!.length > 0),
    {
      message: "Describe the image for screen readers.",
      path: ["photoAlt"],
    },
  );

export const saveResumeSchema = z.object({
  publicId: z.string().trim().min(1).max(255).nullable().optional(),
  url: httpsUrlSchema.nullable().optional(),
  fileName: z.string().trim().min(1).max(200).nullable().optional(),
  sizeBytes: z.number().int().positive().max(5 * 1024 * 1024).nullable().optional(),
});

export type SaveProfileInput = z.infer<typeof saveProfileSchema>;
export type SaveResumeInput = z.infer<typeof saveResumeSchema>;
