import { notFound } from "next/navigation";
import { projectSlugSchema } from "@/lib/schemas/projects/project";

export function parseProjectSlugParam(raw: { slug?: string }): string {
  const parsed = projectSlugSchema.safeParse(raw.slug);
  if (!parsed.success) {
    notFound();
  }
  return parsed.data;
}
