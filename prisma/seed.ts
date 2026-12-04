import fs from "node:fs";
import { PrismaClient, PublishStatus, SocialPlatform } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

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
}

main()
  .catch((error) => {
    console.error({ seedError: error });
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
