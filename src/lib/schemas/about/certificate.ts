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

export const certificateInputSchema = z
  .object({
    title: z.string().trim().min(1).max(LIMITS.titleMaxLength),
    issuer: z.string().trim().min(1).max(LIMITS.titleMaxLength),
    issuedOn: z.coerce.date(),
    credentialUrl: httpUrlSchema.nullable().optional(),
    imageUrl: httpUrlSchema.nullable().optional(),
    imagePublicId: z.string().trim().max(255).nullable().optional(),
    sortOrder: z.number().int().min(0).max(1000).optional(),
  })
  .strict();

export const updateCertificateSchema = certificateInputSchema.extend({
  id: z.string().trim().min(1).max(LIMITS.idMaxLength),
});

export type CertificateInput = z.infer<typeof certificateInputSchema>;
export type UpdateCertificateInput = z.infer<typeof updateCertificateSchema>;
