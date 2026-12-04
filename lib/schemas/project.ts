import { z } from "zod";

const httpsUrlSchema = z
  .string()
  .trim()
  .url("Enter a full link starting with https://")
  .refine((val) => val.startsWith("https://"), "Enter a full link starting with https://");

export const projectImageSchema = z.object({
  url: httpsUrlSchema,
  publicId: z.string().trim().min(1).max(255),
  alt: z.string().trim().min(1, "Describe the image for screen readers.").max(200),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  sortOrder: z.number().int().min(0),
});

export const upsertProjectSchema = z.object({
  id: z.string().trim().min(1).optional(),
  slug: z
    .string()
    .trim()
    .min(1, "Enter a slug.")
    .max(80, "Keep the slug under 80 characters.")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, digits, and hyphens only."),
  title: z.string().trim().min(1, "Enter a title.").max(120),
  tagline: z.string().trim().min(1, "Enter a tagline.").max(240),
  summary: z.string().trim().min(1, "Enter a summary.").max(5000),
  category: z.string().trim().min(1, "Select a category.").max(60),
  liveUrl: httpsUrlSchema.optional().nullable().or(z.literal("")),
  githubUrl: httpsUrlSchema.optional().nullable().or(z.literal("")),
  stack: z.array(z.string().trim().min(1).max(40)).max(20),
  featured: z.boolean().default(false),
  images: z.array(projectImageSchema).max(3, "At most 3 images per project."),
});

export const upsertProjectCategorySchema = z.object({
  id: z.string().trim().min(1).optional(),
  label: z
    .string()
    .trim()
    .min(1, "Enter a filter label.")
    .max(40, "Keep the label under 40 characters."),
});

export type ProjectImageInput = z.infer<typeof projectImageSchema>;
export type UpsertProjectInput = z.infer<typeof upsertProjectSchema>;
export type UpsertProjectCategoryInput = z.infer<typeof upsertProjectCategorySchema>;
