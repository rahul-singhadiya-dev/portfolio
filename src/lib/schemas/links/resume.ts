import { z } from "zod";
import { LIMITS } from "@/constants/limits";

const httpsUrlSchema = z
  .string()
  .trim()
  .max(LIMITS.urlMaxLength)
  .url()
  .refine((value) => value.startsWith("https://"), "Resume URL must start with https://");

export const updateResumeSchema = z
  .object({
    url: httpsUrlSchema,
    publicId: z.string().trim().min(1).max(255),
    fileName: z
      .string()
      .trim()
      .min(1)
      .max(LIMITS.resumeFileNameMaxLength)
      .refine((name) => name.toLowerCase().endsWith(".pdf"), "File name must end with .pdf"),
  })
  .strict();

export type UpdateResumeInput = z.infer<typeof updateResumeSchema>;
