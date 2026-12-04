import { describe, expect, it } from "vitest";
import { upsertProjectSchema } from "./project";

describe("upsertProjectSchema", () => {
  const validProject = {
    slug: "userscope",
    title: "UserScope",
    tagline: "Analytics dashboard for teams.",
    summary: "Built with Next.js and Postgres.",
    category: "FULL_STACK" as const,
    liveUrl: "https://userscope.example.com",
    githubUrl: "https://github.com/rahul/userscope",
    stack: ["Next.js", "Prisma"],
    featured: true,
    images: [
      {
        url: "https://res.cloudinary.com/demo/image/upload/p1.png",
        publicId: "rs/projects/p1",
        alt: "UserScope dashboard",
        width: 1200,
        height: 750,
        sortOrder: 0,
      },
    ],
  };

  it("accepts a valid project", () => {
    expect(upsertProjectSchema.safeParse(validProject).success).toBe(true);
  });

  it("rejects uppercase or spaces in slug", () => {
    expect(
      upsertProjectSchema.safeParse({ ...validProject, slug: "User_Scope" }).success,
    ).toBe(false);
  });

  it("rejects non-https liveUrl", () => {
    expect(
      upsertProjectSchema.safeParse({ ...validProject, liveUrl: "http://example.com" }).success,
    ).toBe(false);
  });

  it("rejects more than 3 images", () => {
    const img = validProject.images[0];
    expect(
      upsertProjectSchema.safeParse({
        ...validProject,
        images: [img, img, img, img],
      }).success,
    ).toBe(false);
  });
});
