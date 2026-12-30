"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { roleSlugSchema } from "@/lib/schemas/developer-roles/developer-role";
import { ALL_ROLES_SLUG } from "@/store/role-lens-slice";

export function normalizeRoleParam(
  rawRole: string | null | undefined,
  allowedSlugs: ReadonlySet<string>,
): string {
  if (!rawRole) {
    return ALL_ROLES_SLUG;
  }
  const parsed = roleSlugSchema.safeParse(rawRole);
  if (!parsed.success) {
    return ALL_ROLES_SLUG;
  }
  return allowedSlugs.has(parsed.data) ? parsed.data : ALL_ROLES_SLUG;
}

export function useSearchState(allowedSlugs: readonly string[]) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const slugSet = new Set(allowedSlugs);
  const urlRole = normalizeRoleParam(searchParams.get("role"), slugSet);

  function setRoleParam(slug: string): void {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (!slug || slug === ALL_ROLES_SLUG) {
      nextParams.delete("role");
    } else {
      nextParams.set("role", slug);
    }
    const query = nextParams.toString();
    const target = query ? `${pathname}?${query}` : pathname;
    router.replace(target, { scroll: false });
  }

  return {
    urlRole,
    setRoleParam,
  };
}
