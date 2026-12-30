import { z } from "zod";
import { SITE_DEFAULTS } from "@/config/site-defaults";
import { LIMITS } from "@/constants/limits";

const ALLOWED_SITE_CONTENT_KEYS = new Set(Object.keys(SITE_DEFAULTS));

export const siteContentEntrySchema = z
  .object({
    key: z
      .string()
      .trim()
      .min(1)
      .max(LIMITS.siteContentKeyMaxLength)
      .regex(/^[a-zA-Z0-9._-]+$/)
      .refine((key) => ALLOWED_SITE_CONTENT_KEYS.has(key), "Unknown site content key."),
    value: z.string().max(LIMITS.siteContentValueMaxLength),
  })
  .strict();

export const updateSiteContentSchema = z
  .object({
    entries: z.array(siteContentEntrySchema).min(1).max(LIMITS.maxListItems),
  })
  .strict();

export type SiteContentEntryInput = z.infer<typeof siteContentEntrySchema>;
export type UpdateSiteContentInput = z.infer<typeof updateSiteContentSchema>;
