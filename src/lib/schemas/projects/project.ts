import { z } from "zod";
import { LIMITS } from "@/constants/limits";

export const projectSlugSchema = z
  .string()
  .trim()
  .min(1)
  .max(LIMITS.slugMaxLength)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only.");

const httpUrlSchema = z
  .string()
  .trim()
  .max(LIMITS.urlMaxLength)
  .url()
  .refine(
    (value) => value.startsWith("https://") || value.startsWith("http://"),
    "URL must start with https:// or http://",
  );

export const projectImageInputSchema = z
  .object({
    url: httpUrlSchema,
    publicId: z.string().trim().min(1).max(255),
    altText: z.string().trim().min(1).max(LIMITS.taglineMaxLength),
    sortOrder: z.number().int().min(0).max(100).default(0),
  })
  .strict();

export const projectInputSchema = z
  .object({
    title: z.string().trim().min(1).max(LIMITS.titleMaxLength),
    slug: projectSlugSchema,
    tagline: z.string().trim().min(1).max(LIMITS.taglineMaxLength),
    summary: z.string().trim().min(1).max(LIMITS.summaryMaxLength),
    problem: z.string().trim().min(1).max(LIMITS.longTextMaxLength),
    solution: z.string().trim().min(1).max(LIMITS.longTextMaxLength),
    challenges: z.string().trim().max(LIMITS.longTextMaxLength).nullable().optional(),
    repoUrl: httpUrlSchema.nullable().optional(),
    demoUrl: httpUrlSchema.nullable().optional(),
    coverUrl: httpUrlSchema.nullable().optional(),
    coverPublicId: z.string().trim().max(255).nullable().optional(),
    isFeatured: z.boolean().default(false),
    isPublished: z.boolean().default(false),
    sortOrder: z.number().int().min(0).max(1000).optional(),
    completedOn: z.coerce.date().nullable().optional(),
    developerRoleIds: z
      .array(z.string().trim().min(1).max(LIMITS.idMaxLength))
      .max(LIMITS.maxListItems)
      .default([]),
    skillIds: z
      .array(z.string().trim().min(1).max(LIMITS.idMaxLength))
      .max(LIMITS.maxListItems)
      .default([]),
    images: z.array(projectImageInputSchema).max(LIMITS.maxProjectImages).default([]),
  })
  .strict();

export const updateProjectSchema = projectInputSchema.extend({
  id: z.string().trim().min(1).max(LIMITS.idMaxLength),
});

export const reorderProjectsSchema = z
  .object({
    orderedIds: z
      .array(z.string().trim().min(1).max(LIMITS.idMaxLength))
      .min(1)
      .max(LIMITS.maxListItems)
      .refine((ids) => new Set(ids).size === ids.length, "Duplicate IDs are not allowed."),
  })
  .strict();

export type ProjectInput = z.infer<typeof projectInputSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type ProjectImageInput = z.infer<typeof projectImageInputSchema>;
