import { z } from "zod";

export const previewSlugSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export async function parsePreviewParams(
  paramsPromise: Promise<{ slug: string }>,
): Promise<string | null> {
  const raw = await paramsPromise;
  const parsed = previewSlugSchema.safeParse(raw?.slug);
  return parsed.success ? parsed.data : null;
}
