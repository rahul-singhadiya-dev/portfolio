import { notFound } from "next/navigation";
import { z } from "zod";

export const projectSlugSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export function safeParseProjectSlug(rawSlug: unknown): string | null {
  const parsed = projectSlugSchema.safeParse(rawSlug);
  return parsed.success ? parsed.data : null;
}

export async function parseProjectParams(
  paramsPromise: Promise<{ slug: string }>,
): Promise<{ slug: string }> {
  const raw = await paramsPromise;
  const slug = safeParseProjectSlug(raw?.slug);
  if (!slug) {
    notFound();
  }
  return { slug };
}
