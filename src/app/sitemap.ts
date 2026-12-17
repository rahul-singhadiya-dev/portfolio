import type { MetadataRoute } from "next";
import { getPublishedSlugs } from "@/lib/data/cached/published-slugs";

function getSiteOrigin(): string {
  return (
    process.env.BETTER_AUTH_URL?.replace(/\/$/, "") ??
    "https://rahulsinghadiya.dev"
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteOrigin();
  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${origin}/` },
    { url: `${origin}/projects` },
    { url: `${origin}/about` },
    { url: `${origin}/contact` },
  ];

  try {
    const projects = await getPublishedSlugs();
    const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
      url: `${origin}/projects/${project.slug}`,
      lastModified: project.updatedAt,
    }));
    return [...staticEntries, ...projectEntries];
  } catch (err) {
    console.error({ route: "/sitemap.xml", err });
    return staticEntries;
  }
}
