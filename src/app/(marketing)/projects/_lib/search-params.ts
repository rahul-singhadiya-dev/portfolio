import { z } from "zod";
import { roleSlugSchema } from "@/lib/schemas/developer-roles/developer-role";
import { ALL_ROLES_SLUG } from "@/store/role-lens-slice";

export const projectsSearchParamsSchema = z.object({
  role: roleSlugSchema.optional(),
});

export function parseProjectsSearchParams(
  raw: Record<string, string | string[] | undefined>,
  allowedSlugs: readonly string[],
): string {
  const candidate = Array.isArray(raw.role) ? raw.role[0] : raw.role;
  const parsed = projectsSearchParamsSchema.safeParse({ role: candidate });
  if (!parsed.success || !parsed.data.role) {
    return ALL_ROLES_SLUG;
  }
  return allowedSlugs.includes(parsed.data.role)
    ? parsed.data.role
    : ALL_ROLES_SLUG;
}

export function buildProjectsHref(roleSlug?: string): string {
  if (!roleSlug || roleSlug === ALL_ROLES_SLUG) {
    return "/projects";
  }
  return `/projects?role=${encodeURIComponent(roleSlug)}`;
}
