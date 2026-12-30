import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaNeon } from "@prisma/adapter-neon";
import {
  AvailabilityStatus,
  PrismaClient,
  SocialPlatform,
  UserRole,
} from "../src/generated/prisma/client";
import { SITE_DEFAULTS } from "../src/config/site-defaults";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  throw new Error("DATABASE_URL is required to run the seed script.");
}

const adapter = new PrismaNeon({ connectionString: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const DEVELOPER_ROLES = [
  {
    name: "Full-Stack Developer",
    slug: "full-stack-developer",
    summary: "End-to-end web applications with Next.js, React, TypeScript, and PostgreSQL.",
    sortOrder: 0,
  },
  {
    name: "Backend Engineer",
    slug: "backend-engineer",
    summary: "Relational schemas, validation pipelines, authentication, and server-side services.",
    sortOrder: 1,
  },
  {
    name: "API Developer",
    slug: "api-developer",
    summary: "Contract-first REST APIs with consistent error shapes, rate limits, and tests.",
    sortOrder: 2,
  },
  {
    name: "Cloud & DevOps",
    slug: "cloud-and-devops",
    summary: "Managed deployments, environment hygiene, CI checks, and serverless databases.",
    sortOrder: 3,
  },
  {
    name: "Data Science",
    slug: "data-science",
    summary: "Python notebooks, exploratory data analysis, and clean data pipelines.",
    sortOrder: 4,
  },
] as const;

const SKILLS = [
  { name: "TypeScript", iconKey: "code", sortOrder: 0, roles: ["full-stack-developer", "backend-engineer", "api-developer"] },
  { name: "Next.js", iconKey: "layers", sortOrder: 1, roles: ["full-stack-developer", "cloud-and-devops"] },
  { name: "React", iconKey: "atom", sortOrder: 2, roles: ["full-stack-developer"] },
  { name: "Node.js", iconKey: "server", sortOrder: 3, roles: ["backend-engineer", "api-developer", "full-stack-developer"] },
  { name: "PostgreSQL", iconKey: "database", sortOrder: 4, roles: ["backend-engineer", "full-stack-developer", "data-science"] },
  { name: "Prisma", iconKey: "database", sortOrder: 5, roles: ["backend-engineer", "full-stack-developer"] },
  { name: "REST APIs", iconKey: "plug", sortOrder: 6, roles: ["api-developer", "backend-engineer"] },
  { name: "Zod", iconKey: "shield", sortOrder: 7, roles: ["api-developer", "backend-engineer", "full-stack-developer"] },
  { name: "Docker", iconKey: "box", sortOrder: 8, roles: ["cloud-and-devops", "backend-engineer"] },
  { name: "GitHub Actions", iconKey: "git-branch", sortOrder: 9, roles: ["cloud-and-devops"] },
  { name: "Python", iconKey: "terminal", sortOrder: 10, roles: ["data-science", "backend-engineer"] },
  { name: "Pandas", iconKey: "bar-chart", sortOrder: 11, roles: ["data-science"] },
] as const;

const SEED_PROJECTS = [
  {
    slug: "singhadiya-dev-portfolio",
    title: "Singhadiya.dev",
    tagline: "Role-lens portfolio built with Next.js 16, Neon PostgreSQL, and Prisma.",
    summary:
      "A monochrome developer portfolio where recruiters pick a role once and see the skills and projects that back it up.",
    problem:
      "Recruiters screening fresher candidates see a list of role claims without knowing which skills belong to which project.",
    solution:
      "Built a database-backed portfolio with a shared role lens across the hero, skills list, and project grid, plus shareable filtered URLs.",
    challenges:
      "Designing ISR caching with tag invalidation in Next.js 16 while keeping the admin edits immediately visible.",
    repoUrl: "https://github.com/example/singhadiya-dev",
    demoUrl: "https://singhadiya.dev",
    isFeatured: true,
    isPublished: true,
    sortOrder: 0,
    completedOn: new Date("2026-12-20"),
    roles: ["full-stack-developer", "backend-engineer", "api-developer", "cloud-and-devops"],
    skills: ["TypeScript", "Next.js", "React", "PostgreSQL", "Prisma", "Zod"],
  },
  {
    slug: "campus-notes-api",
    title: "Campus Notes API",
    tagline: "REST API for organizing BCA semester notes with role-based moderation.",
    summary:
      "A structured backend service for uploading metadata, tagging subjects, and searching lecture notes with validated query filters.",
    problem:
      "Students shared study PDFs inside noisy chat threads where older subjects were hard to find before exams.",
    solution:
      "Created a REST API with PostgreSQL indexing, Zod request validation, database-backed rate limiting, and consistent error responses.",
    challenges:
      "Keeping pagination deterministic with cursor tiebreakers while filtering across multiple subject tags.",
    repoUrl: "https://github.com/example/campus-notes-api",
    demoUrl: null,
    isFeatured: true,
    isPublished: true,
    sortOrder: 1,
    completedOn: new Date("2026-10-15"),
    roles: ["backend-engineer", "api-developer", "cloud-and-devops"],
    skills: ["Node.js", "TypeScript", "PostgreSQL", "REST APIs", "Zod", "Docker"],
  },
  {
    slug: "job-listing-trends",
    title: "Entry-Level Dev Job Trends",
    tagline: "Exploratory analysis of skill demand across fresher developer listings.",
    summary:
      "Cleaned and analyzed publicly shared job descriptions to compare required skills across web, backend, and data roles.",
    problem:
      "Fresher developers often study popular tools without knowing which skills appear together in real entry-level postings.",
    solution:
      "Built a reproducible Python cleaning pipeline and grouped postings into role clusters to surface recurring stack pairs.",
    challenges:
      "Normalizing inconsistent skill names and separating mandatory requirements from optional nice-to-haves.",
    repoUrl: "https://github.com/example/job-listing-trends",
    demoUrl: null,
    isFeatured: true,
    isPublished: true,
    sortOrder: 2,
    completedOn: new Date("2026-08-22"),
    roles: ["data-science", "backend-engineer"],
    skills: ["Python", "Pandas", "PostgreSQL"],
  },
] as const;

const SOCIAL_LINKS = [
  { platform: SocialPlatform.GITHUB, label: "GitHub", url: "https://github.com/example", sortOrder: 0 },
  { platform: SocialPlatform.LINKEDIN, label: "LinkedIn", url: "https://linkedin.com/in/example", sortOrder: 1 },
  { platform: SocialPlatform.X, label: "X", url: "https://x.com/example", sortOrder: 2 },
] as const;

const EDUCATION_ENTRIES = [
  {
    institution: "University (Update in Admin)",
    qualification: "Bachelor of Computer Applications (BCA)",
    startYear: 2023,
    endYear: 2026,
    description: "Focused on web development, database management, data structures, and backend engineering.",
    sortOrder: 0,
  },
] as const;

const TIMELINE_ENTRIES = [
  {
    title: "Shipped Singhadiya.dev",
    description: "Built a role-lens portfolio backed by Next.js 16, Neon PostgreSQL, and Prisma.",
    happenedOn: new Date("2026-12-20"),
    projectSlug: "singhadiya-dev-portfolio",
    sortOrder: 0,
  },
  {
    title: "Built Campus Notes API",
    description: "Designed a validated REST API with PostgreSQL indexing and rate limiting.",
    happenedOn: new Date("2026-10-15"),
    projectSlug: "campus-notes-api",
    sortOrder: 1,
  },
  {
    title: "Completed Job Listing Trends analysis",
    description: "Cleaned and grouped entry-level developer listings with Python and Pandas.",
    happenedOn: new Date("2026-08-22"),
    projectSlug: "job-listing-trends",
    sortOrder: 2,
  },
] as const;

async function seedProfile(): Promise<void> {
  const existing = await prisma.profile.findFirst();
  if (existing) {
    return;
  }

  await prisma.profile.create({
    data: {
      fullName: "Rahul Singhadiya",
      location: "India",
      email: "rahul@example.com",
      pronouns: "he/him",
      description:
        "Fresher BCA developer building full-stack web apps, REST APIs, and cloud services. Pick a role to see the work behind it.",
      cyclingPhrases: [
        "BUILDING WEB PLATFORMS",
        "REST APIS",
        "CLOUD SERVICES",
        "MEDIA APPS",
      ],
      availability: AvailabilityStatus.OPEN_TO_WORK,
      availabilityLabel: "Open to work",
    },
  });
}

async function seedDeveloperRoles(): Promise<Map<string, string>> {
  const roleIdBySlug = new Map<string, string>();
  for (const role of DEVELOPER_ROLES) {
    const saved = await prisma.developerRole.upsert({
      where: { slug: role.slug },
      update: {
        name: role.name,
        summary: role.summary,
        sortOrder: role.sortOrder,
      },
      create: {
        name: role.name,
        slug: role.slug,
        summary: role.summary,
        sortOrder: role.sortOrder,
        isVisible: true,
      },
    });
    roleIdBySlug.set(saved.slug, saved.id);
  }
  return roleIdBySlug;
}

async function seedSkills(roleIdBySlug: Map<string, string>): Promise<Map<string, string>> {
  const skillIdByName = new Map<string, string>();
  for (const skill of SKILLS) {
    const roleConnections = skill.roles
      .map((slug) => roleIdBySlug.get(slug))
      .filter((id): id is string => Boolean(id))
      .map((id) => ({ id }));

    const saved = await prisma.skill.upsert({
      where: { name: skill.name },
      update: {
        iconKey: skill.iconKey,
        sortOrder: skill.sortOrder,
        developerRoles: { set: roleConnections },
      },
      create: {
        name: skill.name,
        iconKey: skill.iconKey,
        sortOrder: skill.sortOrder,
        isVisible: true,
        developerRoles: { connect: roleConnections },
      },
    });
    skillIdByName.set(saved.name, saved.id);
  }
  return skillIdByName;
}

async function seedProjects(
  roleIdBySlug: Map<string, string>,
  skillIdByName: Map<string, string>,
): Promise<void> {
  for (const project of SEED_PROJECTS) {
    const roleConnections = project.roles
      .map((slug) => roleIdBySlug.get(slug))
      .filter((id): id is string => Boolean(id))
      .map((id) => ({ id }));

    const skillConnections = project.skills
      .map((name) => skillIdByName.get(name))
      .filter((id): id is string => Boolean(id))
      .map((id) => ({ id }));

    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        tagline: project.tagline,
        summary: project.summary,
        problem: project.problem,
        solution: project.solution,
        challenges: project.challenges,
        repoUrl: project.repoUrl,
        demoUrl: project.demoUrl,
        isFeatured: project.isFeatured,
        isPublished: project.isPublished,
        sortOrder: project.sortOrder,
        completedOn: project.completedOn,
        developerRoles: { set: roleConnections },
        skills: { set: skillConnections },
      },
      create: {
        title: project.title,
        slug: project.slug,
        tagline: project.tagline,
        summary: project.summary,
        problem: project.problem,
        solution: project.solution,
        challenges: project.challenges,
        repoUrl: project.repoUrl,
        demoUrl: project.demoUrl,
        isFeatured: project.isFeatured,
        isPublished: project.isPublished,
        sortOrder: project.sortOrder,
        completedOn: project.completedOn,
        developerRoles: { connect: roleConnections },
        skills: { connect: skillConnections },
      },
    });
  }
}

async function seedSocialLinks(): Promise<void> {
  const existingCount = await prisma.socialLink.count();
  if (existingCount > 0) {
    return;
  }

  await prisma.socialLink.createMany({
    data: SOCIAL_LINKS.map((link) => ({
      platform: link.platform,
      label: link.label,
      url: link.url,
      sortOrder: link.sortOrder,
      isVisible: true,
    })),
  });
}

async function seedResume(): Promise<void> {
  const existing = await prisma.resume.findFirst();
  if (existing) {
    return;
  }

  await prisma.resume.create({
    data: {
      url: "https://res.cloudinary.com/example/raw/upload/singhadiya-dev/resume/rahul-singhadiya-resume.pdf",
      publicId: "singhadiya-dev/resume/rahul-singhadiya-resume",
      fileName: "Rahul-Singhadiya-Resume.pdf",
    },
  });
}

async function seedSiteContent(): Promise<void> {
  for (const [key, value] of Object.entries(SITE_DEFAULTS)) {
    await prisma.siteContent.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }
}

async function seedEducation(): Promise<void> {
  const existingCount = await prisma.education.count();
  if (existingCount > 0) {
    return;
  }

  await prisma.education.createMany({
    data: EDUCATION_ENTRIES.map((entry) => ({
      institution: entry.institution,
      qualification: entry.qualification,
      startYear: entry.startYear,
      endYear: entry.endYear,
      description: entry.description,
      sortOrder: entry.sortOrder,
    })),
  });
}

async function seedTimeline(): Promise<void> {
  const existingCount = await prisma.timelineEntry.count();
  if (existingCount > 0) {
    return;
  }

  const projects = await prisma.project.findMany({
    select: { id: true, slug: true },
  });
  const projectIdBySlug = new Map(projects.map((p) => [p.slug, p.id]));

  await prisma.timelineEntry.createMany({
    data: TIMELINE_ENTRIES.map((entry) => ({
      title: entry.title,
      description: entry.description,
      happenedOn: entry.happenedOn,
      projectId: entry.projectSlug ? (projectIdBySlug.get(entry.projectSlug) ?? null) : null,
      sortOrder: entry.sortOrder,
    })),
  });
}

async function seedAdminUser(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD;
  if (!email || !initialPassword) {
    console.info("Skipping Admin user seed (ADMIN_EMAIL or ADMIN_INITIAL_PASSWORD not set).");
    return;
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return;
  }

  const passwordHash = await bcrypt.hash(initialPassword, 12);
  await prisma.user.create({
    data: {
      email,
      passwordHash,
      role: UserRole.ADMIN,
    },
  });
}

async function main(): Promise<void> {
  await seedAdminUser();
  await seedProfile();
  const roleIdBySlug = await seedDeveloperRoles();
  const skillIdByName = await seedSkills(roleIdBySlug);
  await seedProjects(roleIdBySlug, skillIdByName);
  await seedSocialLinks();
  await seedResume();
  await seedSiteContent();
  await seedEducation();
  await seedTimeline();
  console.info("Phase 1 & 2 seed completed.");
}

main()
  .catch((err: unknown) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
