import type { MetadataRoute } from "next";
import { listPublishedProjects } from "@/lib/data/cached/projects/projects";
import { logger } from "@/lib/logging/logger";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];

  try {
    const projects = await listPublishedProjects();
    const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }));
    return [...staticRoutes, ...projectRoutes];
  } catch (err: unknown) {
    logger.warn("Sitemap could not load published projects; returning static routes", {
      route: "/sitemap.xml",
      err,
    });
    return staticRoutes;
  }
}
