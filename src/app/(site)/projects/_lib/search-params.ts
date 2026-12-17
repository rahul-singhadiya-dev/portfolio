export type ProjectFilterCategory = string;
export type ProjectFilterRole = string;

export function parseProjectsSearchParams(
  raw: Record<string, string | string[] | undefined>,
  validCategories?: string[],
  validRoles?: string[],
): { category: ProjectFilterCategory; role: ProjectFilterRole } {
  const firstCategory = Array.isArray(raw.category)
    ? raw.category[0]
    : raw.category;
  let category: ProjectFilterCategory = "ALL";
  if (firstCategory && firstCategory !== "ALL") {
    const normalized = firstCategory.trim();
    if (validCategories) {
      category = validCategories.includes(normalized) ? normalized : "ALL";
    } else if (/^[A-Z0-9_]+$/.test(normalized)) {
      category = normalized;
    }
  }

  const firstRole = Array.isArray(raw.role) ? raw.role[0] : raw.role;
  let role: ProjectFilterRole = "ALL";
  if (firstRole && firstRole !== "ALL") {
    const normalizedRole = firstRole.trim();
    if (validRoles) {
      role =
        validRoles.find(
          (candidate) => candidate.toLowerCase() === normalizedRole.toLowerCase(),
        ) ?? "ALL";
    } else if (normalizedRole.length > 0) {
      role = normalizedRole;
    }
  }

  return { category, role };
}

export function buildProjectsFilterHref({
  category = "ALL",
  role = "ALL",
}: {
  category?: ProjectFilterCategory;
  role?: ProjectFilterRole;
}): string {
  const params = new URLSearchParams();
  if (category !== "ALL") params.set("category", category);
  if (role !== "ALL") params.set("role", role);
  const query = params.toString();
  return query ? `/projects?${query}` : "/projects";
}

const ROLE_CATEGORY_MAP: Array<{
  roleKeywords: string[];
  categories: string[];
  stackKeywords: string[];
}> = [
  {
    roleKeywords: ["full-stack", "fullstack"],
    categories: ["FULL_STACK"],
    stackKeywords: ["next.js", "node.js", "postgresql", "prisma"],
  },
  {
    roleKeywords: ["front", "ui", "ux", "design"],
    categories: ["FRONTEND", "FULL_STACK"],
    stackKeywords: ["react", "tailwind", "radix", "motion", "ui", "css"],
  },
  {
    roleKeywords: ["back", "api", "server"],
    categories: ["BACKEND", "FULL_STACK"],
    stackKeywords: ["node.js", "postgresql", "prisma", "zod", "rest"],
  },
  {
    roleKeywords: ["cloud", "devops", "infra", "data"],
    categories: ["CLOUD", "BACKEND"],
    stackKeywords: ["docker", "cloudinary", "neon", "aws", "vercel"],
  },
  {
    roleKeywords: ["product", "web"],
    categories: ["FULL_STACK", "FRONTEND"],
    stackKeywords: ["next.js", "react", "typescript"],
  },
];

export function projectMatchesRole(
  project: {
    category: string;
    title: string;
    tagline: string;
    stack: string[];
  },
  role: ProjectFilterRole,
): boolean {
  if (role === "ALL") return true;

  const lowerRole = role.toLowerCase();
  const stackLower = project.stack.map((item) => item.toLowerCase());
  const textLower = `${project.title} ${project.tagline}`.toLowerCase();

  if (
    textLower.includes(lowerRole) ||
    stackLower.some((item) => item.includes(lowerRole))
  ) {
    return true;
  }

  for (const rule of ROLE_CATEGORY_MAP) {
    if (rule.roleKeywords.some((kw) => lowerRole.includes(kw))) {
      if (rule.categories.includes(project.category)) return true;
      if (
        rule.stackKeywords.some((kw) =>
          stackLower.some((item) => item.includes(kw)),
        )
      ) {
        return true;
      }
    }
  }

  return false;
}
