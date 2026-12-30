import { z } from "zod";
import { LIMITS } from "@/constants/limits";

export const socialPlatformSchema = z.enum(["GITHUB", "LINKEDIN", "X", "OTHER"]);

const httpUrlSchema = z
  .string()
  .trim()
  .max(LIMITS.urlMaxLength)
  .url()
  .refine(
    (value) => value.startsWith("https://") || value.startsWith("http://"),
    "URL must start with https:// or http://",
  );

export const socialLinkInputSchema = z
  .object({
    platform: socialPlatformSchema,
    label: z.string().trim().min(1).max(LIMITS.labelMaxLength),
    url: httpUrlSchema,
    sortOrder: z.number().int().min(0).max(1000).optional(),
    isVisible: z.boolean().default(true),
  })
  .strict();

export const updateSocialLinkSchema = socialLinkInputSchema.extend({
  id: z.string().trim().min(1).max(LIMITS.idMaxLength),
});

export const reorderSocialLinksSchema = z
  .object({
    orderedIds: z
      .array(z.string().trim().min(1).max(LIMITS.idMaxLength))
      .min(1)
      .max(LIMITS.maxListItems)
      .refine((ids) => new Set(ids).size === ids.length, "Duplicate IDs are not allowed."),
  })
  .strict();

export type SocialLinkInput = z.infer<typeof socialLinkInputSchema>;
export type UpdateSocialLinkInput = z.infer<typeof updateSocialLinkSchema>;
