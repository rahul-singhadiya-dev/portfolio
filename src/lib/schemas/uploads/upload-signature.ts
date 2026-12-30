import { z } from "zod";

export const ALLOWED_UPLOAD_PURPOSES = [
  "project-cover",
  "project-gallery",
  "profile-photo",
  "certificate",
  "resume",
] as const;

export const uploadPurposeSchema = z.enum(ALLOWED_UPLOAD_PURPOSES);

export const uploadSignatureRequestSchema = z
  .object({
    purpose: uploadPurposeSchema,
    contentType: z.string().trim().min(1).max(100),
    fileSizeBytes: z.number().int().positive().max(10 * 1024 * 1024),
  })
  .strict();

export type UploadPurpose = z.infer<typeof uploadPurposeSchema>;
export type UploadSignatureRequest = z.infer<typeof uploadSignatureRequestSchema>;
