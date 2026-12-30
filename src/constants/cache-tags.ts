export const CACHE_TAGS = {
  profile: "profile",
  developerRoles: "developer-roles",
  skills: "skills",
  projects: "projects",
  project: (slug: string) => `project:${slug}`,
  socialLinks: "social-links",
  resume: "resume",
  siteContent: "site-content",
  about: "about",
} as const;
