export type ProjectFilterCategory = string;

export function parseProjectsSearchParams(
  raw: Record<string, string | string[] | undefined>,
  validCategories?: string[],
): { category: ProjectFilterCategory } {
  const first = Array.isArray(raw.category) ? raw.category[0] : raw.category;
  if (!first || first === "ALL") {
    return { category: "ALL" };
  }

  const normalized = first.trim();
  if (validCategories) {
    return {
      category: validCategories.includes(normalized) ? normalized : "ALL",
    };
  }

  return {
    category: /^[A-Z0-9_]+$/.test(normalized) ? normalized : "ALL",
  };
}

export function buildProjectsFilterHref(
  category: ProjectFilterCategory,
): string {
  return category === "ALL" ? "/projects" : `/projects?category=${encodeURIComponent(category)}`;
}
