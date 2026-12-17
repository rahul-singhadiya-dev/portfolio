import fs from "node:fs";
import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import {
  LinkProofStatus,
  PrismaClient,
  PublishStatus,
  SocialPlatform,
} from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { ensureDefaultAdminUser } from "../src/lib/admin-bootstrap";

if (fs.existsSync(".env")) {
  process.loadEnvFile(".env");
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required to run prisma/seed.ts");
}

const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.profile.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      name: "Rahul Singhadiya",
      role: "Full-Stack Developer",
      description:
        "Fresh BCA graduate who builds full-stack web apps: clean APIs, fast pages, and cloud deployments I can show you.",
      location: "India",
      pronouns: "he/him",
      typingPhrases: [
        "BUILDING WEB PLATFORMS",
        "REST APIS",
        "CLOUD SERVICES",
        "MEDIA APPS",
      ],
      availabilityEnabled: true,
      availabilityText: "Open to work",
    },
  });

  await prisma.about.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      bio: [
        "I'm Rahul Singhadiya, a full-stack developer. I recently finished my Bachelor of Computer Applications (BCA), and I build web apps from the database to the interface.",
        "I like clear code, small features that work, and shipping projects people can open and use.",
      ].join("\n\n"),
    },
  });

  const defaultCategories = [
    { slug: "FULL_STACK", label: "Full-Stack", sortOrder: 0 },
    { slug: "FRONTEND", label: "Frontend", sortOrder: 1 },
    { slug: "BACKEND", label: "Backend", sortOrder: 2 },
    { slug: "CLOUD", label: "Cloud", sortOrder: 3 },
  ];

  for (const cat of defaultCategories) {
    await prisma.projectCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  const existingLinks = await prisma.socialLink.findMany({
    where: { deletedAt: null },
    select: { platform: true },
  });
  const existingPlatforms = new Set(existingLinks.map((l) => l.platform));

  const defaultLinks: Array<{
    platform: SocialPlatform;
    url: string;
    handle: string;
    sortOrder: number;
  }> = [
    {
      platform: SocialPlatform.EMAIL,
      url: "rahul@rahulsinghadiya.dev",
      handle: "rahul@rahulsinghadiya.dev",
      sortOrder: 0,
    },
    {
      platform: SocialPlatform.GITHUB,
      url: "https://github.com/rahulsinghadiya",
      handle: "@rahulsinghadiya",
      sortOrder: 1,
    },
    {
      platform: SocialPlatform.LINKEDIN,
      url: "https://linkedin.com/in/rahulsinghadiya",
      handle: "in/rahulsinghadiya",
      sortOrder: 2,
    },
    {
      platform: SocialPlatform.X,
      url: "https://x.com/rahulsinghadiya",
      handle: "@rahulsinghadiya",
      sortOrder: 3,
    },
  ];

  for (const link of defaultLinks) {
    if (!existingPlatforms.has(link.platform)) {
      await prisma.socialLink.create({
        data: {
          ...link,
          status: PublishStatus.PUBLISHED,
        },
      });
    }
  }

  await seedDummyTimeline();
  await seedDummySkills();
  await seedDummyMediaAndProjects();
  await ensureDefaultAdminUser(prisma);
}

function initCloudinary(): boolean {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (!cloudName || !apiKey || !apiSecret) {
    console.warn("Cloudinary env vars not set; skipping dummy image uploads.");
    return false;
  }
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
  return true;
}

async function uploadSvgImage(
  svg: string,
  folder: string,
  publicId: string,
): Promise<{ url: string; publicId: string; width: number; height: number }> {
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  const dataUri = `data:image/png;base64,${pngBuffer.toString("base64")}`;
  const result = await cloudinary.uploader.upload(dataUri, {
    folder,
    public_id: publicId,
    overwrite: true,
    resource_type: "image",
  });
  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
  };
}

function makeAvatarSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 640 640">
  <defs>
    <radialGradient id="g" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#252932"/>
      <stop offset="100%" stop-color="#0B0C0E"/>
    </radialGradient>
  </defs>
  <rect width="640" height="640" fill="url(#g)"/>
  <circle cx="320" cy="245" r="105" fill="#F2F3F5" fill-opacity="0.14"/>
  <path d="M150 560C165 435 235 385 320 385C405 385 475 435 490 560" fill="#F2F3F5" fill-opacity="0.14"/>
  <text x="320" y="348" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="136" letter-spacing="-6" fill="#F2F3F5">RS</text>
</svg>`;
}

function makeAboutSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="1100" viewBox="0 0 880 1100">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#15171B"/>
      <stop offset="100%" stop-color="#0B0C0E"/>
    </linearGradient>
  </defs>
  <rect width="880" height="1100" fill="url(#bg)"/>
  <rect x="64" y="64" width="752" height="972" rx="32" fill="none" stroke="#F2F3F5" stroke-opacity="0.12" stroke-width="2"/>
  <circle cx="440" cy="400" r="140" fill="#F2F3F5" fill-opacity="0.1"/>
  <path d="M220 820C240 650 330 580 440 580C550 580 640 650 660 820" fill="#F2F3F5" fill-opacity="0.1"/>
  <circle cx="140" cy="140" r="10" fill="#3ED68E"/>
  <text x="168" y="147" font-family="monospace" font-size="22" fill="#A7ACB6">FULL-STACK DEVELOPER</text>
  <text x="440" y="950" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="38" fill="#F2F3F5">Rahul Singhadiya</text>
</svg>`;
}

function makeProjectSvg(
  title: string,
  subtitle: string,
  accent: string,
): string {
  const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const safeSub = subtitle.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#15171B"/>
      <stop offset="100%" stop-color="#0B0C0E"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#pbg)"/>
  <g opacity="0.12" stroke="#F2F3F5" stroke-width="1">
    <line x1="0" y1="150" x2="1200" y2="150"/>
    <line x1="0" y1="300" x2="1200" y2="300"/>
    <line x1="0" y1="450" x2="1200" y2="450"/>
    <line x1="0" y1="600" x2="1200" y2="600"/>
    <line x1="240" y1="0" x2="240" y2="750"/>
    <line x1="480" y1="0" x2="480" y2="750"/>
    <line x1="720" y1="0" x2="720" y2="750"/>
    <line x1="960" y1="0" x2="960" y2="750"/>
  </g>
  <rect x="88" y="96" width="1024" height="558" rx="24" fill="#1B1E24" stroke="#F2F3F5" stroke-opacity="0.14" stroke-width="2"/>
  <circle cx="132" cy="140" r="9" fill="#FF8077"/>
  <circle cx="162" cy="140" r="9" fill="#F2B84B"/>
  <circle cx="192" cy="140" r="9" fill="#3ED68E"/>
  <rect x="132" y="210" width="140" height="32" rx="16" fill="${accent}" fill-opacity="0.22"/>
  <text x="202" y="232" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="${accent}">PREVIEW</text>
  <text x="132" y="320" font-family="sans-serif" font-weight="800" font-size="56" fill="#F2F3F5">${safeTitle}</text>
  <text x="132" y="378" font-family="sans-serif" font-size="26" fill="#A7ACB6">${safeSub}</text>
  <rect x="132" y="450" width="440" height="120" rx="16" fill="#0B0C0E" stroke="#F2F3F5" stroke-opacity="0.1"/>
  <rect x="600" y="450" width="440" height="120" rx="16" fill="#0B0C0E" stroke="#F2F3F5" stroke-opacity="0.1"/>
  <rect x="164" y="486" width="180" height="14" rx="7" fill="${accent}" fill-opacity="0.7"/>
  <rect x="164" y="518" width="290" height="12" rx="6" fill="#F2F3F5" fill-opacity="0.2"/>
  <rect x="632" y="486" width="140" height="14" rx="7" fill="#F2F3F5" fill-opacity="0.5"/>
  <rect x="632" y="518" width="320" height="12" rx="6" fill="#F2F3F5" fill-opacity="0.2"/>
</svg>`;
}

async function seedDummyTimeline() {
  const count = await prisma.timelineItem.count({
    where: { deletedAt: null },
  });
  if (count > 0) return;

  const items = [
    {
      period: "2023 — 2026",
      title: "Bachelor of Computer Applications (BCA)",
      detail:
        "Focused on data structures, relational databases, web architecture, and cloud computing.",
      sortOrder: 0,
    },
    {
      period: "2025",
      title: "Full-Stack Web Projects & REST APIs",
      detail:
        "Built production-ready Next.js, PostgreSQL, and Node.js applications with authentication and media pipelines.",
      sortOrder: 1,
    },
    {
      period: "2026",
      title: "Open to Full-Stack Developer Roles",
      detail:
        "Shipping clean interfaces, typed backends, and reliable cloud deployments.",
      sortOrder: 2,
    },
  ];

  await prisma.timelineItem.createMany({ data: items });
}

async function seedDummySkills() {
  const count = await prisma.skill.count({
    where: { deletedAt: null },
  });
  if (count > 0) return;

  const skills = [
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Tailwind CSS",
    "REST APIs",
    "Docker",
    "Cloudinary",
  ];

  await prisma.skill.createMany({
    data: skills.map((name, sortOrder) => ({
      name,
      sortOrder,
      status: PublishStatus.PUBLISHED,
    })),
  });
}

async function seedDummyMediaAndProjects() {
  const hasCloudinary = initCloudinary();
  if (!hasCloudinary) return;

  const profile = await prisma.profile.findUnique({
    where: { id: "singleton" },
    select: { photoUrl: true },
  });

  if (profile && !profile.photoUrl) {
    const avatar = await uploadSvgImage(
      makeAvatarSvg(),
      "rs-portfolio/avatar",
      "seed-avatar",
    );
    await prisma.profile.update({
      where: { id: "singleton" },
      data: {
        photoUrl: avatar.url,
        photoPublicId: avatar.publicId,
        photoAlt: "Rahul Singhadiya portrait",
      },
    });
  }

  const about = await prisma.about.findUnique({
    where: { id: "singleton" },
    select: { photoUrl: true },
  });

  if (about && !about.photoUrl) {
    const aboutImg = await uploadSvgImage(
      makeAboutSvg(),
      "rs-portfolio/about",
      "seed-about",
    );
    await prisma.about.update({
      where: { id: "singleton" },
      data: {
        photoUrl: aboutImg.url,
        photoPublicId: aboutImg.publicId,
        photoAlt: "Rahul Singhadiya developer workspace",
      },
    });
  }

  const projectCount = await prisma.project.count({
    where: { deletedAt: null },
  });
  if (projectCount > 0) return;

  const dummyProjects = [
    {
      slug: "pulseboard-analytics",
      title: "PulseBoard Analytics",
      tagline: "Real-time API latency & uptime monitor for web services",
      summary:
        "A full-stack observability dashboard built with Next.js, PostgreSQL, and background health workers. Tracks p95 latency, regional uptime checks, and webhook incident alerts.",
      category: "FULL_STACK",
      liveUrl: "https://example.com/pulseboard",
      githubUrl: "https://github.com/rahulsinghadiya/pulseboard",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
      featured: true,
      sortOrder: 0,
      accent: "#3ED68E",
    },
    {
      slug: "snapvault-media-cdn",
      title: "SnapVault Media Pipeline",
      tagline: "Signed direct-to-cloud image optimization and asset gallery",
      summary:
        "Serverless media upload pipeline using signed Cloudinary requests, responsive WebP delivery, and role-based album management with instant cache invalidation.",
      category: "CLOUD",
      liveUrl: "https://example.com/snapvault",
      githubUrl: "https://github.com/rahulsinghadiya/snapvault",
      stack: ["Node.js", "Cloudinary", "Next.js", "Neon", "Docker"],
      featured: true,
      sortOrder: 1,
      accent: "#F2B84B",
    },
    {
      slug: "ledgerflow-rest-api",
      title: "LedgerFlow REST API",
      tagline: "Idempotent invoicing & webhook-driven payment service",
      summary:
        "Typed REST API designed for multi-tenant billing workflows with rate limiting, idempotency keys, OpenAPI validation, and automated integration tests.",
      category: "BACKEND",
      liveUrl: null,
      githubUrl: "https://github.com/rahulsinghadiya/ledgerflow",
      stack: ["TypeScript", "Node.js", "PostgreSQL", "Zod", "Vitest"],
      featured: true,
      sortOrder: 2,
      accent: "#60A5FA",
    },
    {
      slug: "monotype-ui-kit",
      title: "Monotype UI System",
      tagline: "Accessible monochrome component primitives & motion presets",
      summary:
        "A lightweight React and Tailwind v4 UI library featuring keyboard-navigable dialogs, reduced-motion reveal primitives, and light/dark theme tokens.",
      category: "FRONTEND",
      liveUrl: "https://example.com/monotype",
      githubUrl: "https://github.com/rahulsinghadiya/monotype-ui",
      stack: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Motion"],
      featured: false,
      sortOrder: 3,
      accent: "#F2F3F5",
    },
  ];

  for (const proj of dummyProjects) {
    const uploaded = await uploadSvgImage(
      makeProjectSvg(proj.title, proj.tagline, proj.accent),
      "rs-portfolio/projects",
      `seed-${proj.slug}`,
    );

    await prisma.project.create({
      data: {
        slug: proj.slug,
        title: proj.title,
        tagline: proj.tagline,
        summary: proj.summary,
        category: proj.category,
        liveUrl: proj.liveUrl,
        githubUrl: proj.githubUrl,
        stack: proj.stack,
        featured: proj.featured,
        sortOrder: proj.sortOrder,
        status: PublishStatus.PUBLISHED,
        proofStatus: proj.liveUrl
          ? LinkProofStatus.LIVE
          : LinkProofStatus.UNCHECKED,
        images: {
          create: {
            url: uploaded.url,
            publicId: uploaded.publicId,
            alt: `${proj.title} preview`,
            width: uploaded.width,
            height: uploaded.height,
            sortOrder: 0,
          },
        },
      },
    });
  }
}

main()
  .catch((error) => {
    console.error({ seedError: error });
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
