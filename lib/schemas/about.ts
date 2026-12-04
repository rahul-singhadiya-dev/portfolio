import { z } from "zod";

const httpsUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL.")
  .refine((val) => val.startsWith("https://"), "Enter a full link starting with https://");

export const saveAboutSchema = z
  .object({
    bio: z.string().trim().min(1, "Enter your bio.").max(3000, "Keep the bio under 3000 characters."),
    photoUrl: httpsUrlSchema.optional().nullable(),
    photoPublicId: z.string().trim().min(1).max(255).optional().nullable(),
    photoAlt: z.string().trim().max(200).optional().nullable(),
  })
  .refine(
    (data) => !data.photoUrl || (Boolean(data.photoAlt) && data.photoAlt!.length > 0),
    {
      message: "Describe the image for screen readers.",
      path: ["photoAlt"],
    },
  );

export const upsertTimelineItemSchema = z.object({
  id: z.string().trim().min(1).optional(),
  period: z.string().trim().min(1, "Enter a time period.").max(60, "Keep the period under 60 characters."),
  title: z.string().trim().min(1, "Enter a title.").max(120, "Keep the title under 120 characters."),
  detail: z.string().trim().max(500, "Keep the detail under 500 characters.").optional().nullable(),
});

export type SaveAboutInput = z.infer<typeof saveAboutSchema>;
export type UpsertTimelineItemInput = z.infer<typeof upsertTimelineItemSchema>;
