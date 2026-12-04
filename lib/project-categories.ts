export interface ProjectCategoryItem {
  id: string;
  slug: string;
  label: string;
  sortOrder: number;
}

export const DEFAULT_PROJECT_CATEGORIES: ProjectCategoryItem[] = [
  { id: "default-full-stack", slug: "FULL_STACK", label: "Full-Stack", sortOrder: 0 },
  { id: "default-frontend", slug: "FRONTEND", label: "Frontend", sortOrder: 1 },
  { id: "default-backend", slug: "BACKEND", label: "Backend", sortOrder: 2 },
  { id: "default-cloud", slug: "CLOUD", label: "Cloud", sortOrder: 3 },
];

export const DEFAULT_CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  DEFAULT_PROJECT_CATEGORIES.map((c) => [c.slug, c.label]),
);

export function buildCategoryLabelMap(
  categories: Array<{ slug: string; label: string }>,
): Record<string, string> {
  return {
    ...DEFAULT_CATEGORY_LABELS,
    ...Object.fromEntries(categories.map((c) => [c.slug, c.label])),
  };
}

export function getCategoryLabel(
  slug: string,
  categoryLabels?: Record<string, string>,
): string {
  return categoryLabels?.[slug] ?? DEFAULT_CATEGORY_LABELS[slug] ?? slug;
}

export function toCategorySlug(label: string): string {
  return label
    .toUpperCase()
    .trim()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40);
}
