export interface SkillRoleGroup {
  id: string;
  number: string;
  label: string;
  skills: string[];
}

const ROLE_SKILL_MATCHERS: Array<{
  roleKeywords: string[];
  skillKeywords: string[];
}> = [
  {
    roleKeywords: ["front", "ui", "ux", "design", "web"],
    skillKeywords: [
      "react",
      "next",
      "typescript",
      "javascript",
      "tailwind",
      "css",
      "html",
      "radix",
      "motion",
      "figma",
    ],
  },
  {
    roleKeywords: ["back", "api", "server", "node"],
    skillKeywords: [
      "node",
      "rest",
      "api",
      "express",
      "typescript",
      "postgres",
      "prisma",
      "zod",
      "auth",
    ],
  },
  {
    roleKeywords: ["cloud", "data", "devops", "infra", "db"],
    skillKeywords: [
      "postgres",
      "sql",
      "prisma",
      "neon",
      "docker",
      "cloudinary",
      "cloud",
      "aws",
      "vercel",
    ],
  },
  {
    roleKeywords: ["product", "test", "qa", "tool"],
    skillKeywords: [
      "next",
      "react",
      "typescript",
      "tailwind",
      "vitest",
      "playwright",
      "git",
      "figma",
    ],
  },
];

export function buildRoleSkillGroups(
  rawRole: string | null | undefined,
  dbSkills: Array<{ name: string }>,
): SkillRoleGroup[] {
  const roles = (rawRole ?? "Full-Stack Developer")
    .split(",")
    .map((r) => r.trim())
    .filter(Boolean);

  const effectiveRoles = roles.length > 0 ? roles : ["Full-Stack Developer"];
  const allSkillNames = dbSkills.map((s) => s.name);

  return effectiveRoles.map((roleLabel, index) => {
    const lowerRole = roleLabel.toLowerCase();
    const isFullStack =
      lowerRole.includes("full-stack") || lowerRole.includes("fullstack");

    const matcher = !isFullStack
      ? ROLE_SKILL_MATCHERS.find((m) =>
          m.roleKeywords.some((kw) => lowerRole.includes(kw)),
        )
      : undefined;

    const matchedSkills = matcher
      ? allSkillNames.filter((name) =>
          matcher.skillKeywords.some((kw) => name.toLowerCase().includes(kw)),
        )
      : allSkillNames;

    return {
      id: `role-${index}`,
      number: String(index + 1).padStart(2, "0"),
      label: roleLabel,
      skills: matchedSkills.length > 0 ? matchedSkills : allSkillNames,
    };
  });
}
