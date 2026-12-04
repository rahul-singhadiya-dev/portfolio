import { z } from "zod";

export const entityTypeSchema = z.enum(["project", "skill", "link", "timeline"]);

export const publishableEntitySchema = z.enum(["project", "skill", "link"]);

export const reorderableEntitySchema = z.enum([
  "project",
  "skill",
  "link",
  "projectCategory",
]);

export const deleteItemSchema = z.object({
  id: z.string().trim().min(1, "Item ID is required."),
});

export const restoreItemSchema = z.object({
  entity: entityTypeSchema,
  id: z.string().trim().min(1, "Item ID is required."),
});

export const reorderItemsSchema = z.object({
  entity: reorderableEntitySchema,
  ids: z.array(z.string().trim().min(1)).min(1, "At least one ID is required."),
});

export const setPublishStateSchema = z.object({
  entity: publishableEntitySchema,
  id: z.string().trim().min(1, "Item ID is required."),
  published: z.boolean(),
});

export const recheckLinkSchema = z.object({
  projectId: z.string().trim().min(1, "Project ID is required."),
});

export const retryRevalidationSchema = z.object({
  scope: z.enum(["profile", "about", "projects", "skills", "links", "all"]),
  slug: z.string().trim().min(1).optional(),
});

export const changeEmailSchema = z.object({
  newEmail: z.string().trim().email("Enter a valid email address."),
  currentPassword: z.string().min(1, "Enter your current password."),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Enter your current password."),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password must be under 128 characters."),
});

export type EntityType = z.infer<typeof entityTypeSchema>;
export type PublishableEntity = z.infer<typeof publishableEntitySchema>;
export type ReorderableEntity = z.infer<typeof reorderableEntitySchema>;
export type DeleteItemInput = z.infer<typeof deleteItemSchema>;
export type RestoreItemInput = z.infer<typeof restoreItemSchema>;
export type ReorderItemsInput = z.infer<typeof reorderItemsSchema>;
export type SetPublishStateInput = z.infer<typeof setPublishStateSchema>;
export type RecheckLinkInput = z.infer<typeof recheckLinkSchema>;
export type RetryRevalidationInput = z.infer<typeof retryRevalidationSchema>;
export type ChangeEmailInput = z.infer<typeof changeEmailSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
