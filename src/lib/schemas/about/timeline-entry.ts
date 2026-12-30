import { z } from "zod";
import { LIMITS } from "@/constants/limits";

const httpUrlSchema = z
  .string()
  .trim()
  .max(LIMITS.urlMaxLength)
  .url()
  .refine(
    (value) => value.startsWith("https://") || value.startsWith("http://"),
    "URL must start with https:// or http://",
  );

export const timelineEntryInputSchema = z
  .object({
    title: z.string().trim().min(1).max(LIMITS.titleMaxLength),
    description: z.string().trim().min(1).max(LIMITS.summaryMaxLength),
    happenedOn: z.coerce.date(),
    linkUrl: httpUrlSchema.nullable().optional(),
    projectId: z.string().trim().min(1).max(LIMITS.idMaxLength).nullable().optional(),
    sortOrder: z.number().int().min(0).max(1000).optional(),
  })
  .strict();

export const updateTimelineEntrySchema = timelineEntryInputSchema.extend({
  id: z.string().trim().min(1).max(LIMITS.idMaxLength),
});

export type TimelineEntryInput = z.infer<typeof timelineEntryInputSchema>;
export type UpdateTimelineEntryInput = z.infer<typeof updateTimelineEntrySchema>;
