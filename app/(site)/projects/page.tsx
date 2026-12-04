import { Suspense } from "react";
import type { Metadata } from "next";
import { getSocialLinks } from "@/lib/data/cached/links";
import { getProjectCategories, getProjects } from "@/lib/data/cached/projects";
import { buildPageMetadata, getSiteUrl, serializeJsonLd } from "@/lib/metadata";
import { RowSkeleton } from "@/app/(site)/_components/project-row/row-skeleton";
import { ProjectsIndexSection } from "@/app/(site)/projects/_components/projects-index-section";
import { parseProjectsSearchParams } from "@/app/(site)/projects/_lib/search-params";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects | Rahul Singhadiya",
  description:
    "Web apps, APIs, and frontends built by Rahul Singhadiya, each with a short write-up of what it does and the stack behind it.",
  canonical: "/projects",
});

async function ProjectsResults({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [projects, categories, socialLinks, rawSearch] = await Promise.all([
    getProjects(),
    getProjectCategories(),
    getSocialLinks(),
    searchParams,
  ]);

  const { category } = parseProjectsSearchParams(
    rawSearch,
    categories.map((c) => c.slug),
  );
  const filteredProjects =
    category === "ALL"
      ? projects
      : projects.filter((project) => project.category === category);

  const githubLink = socialLinks.find((link) => link.platform === "GITHUB");
  const siteUrl = getSiteUrl();

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `${siteUrl}/projects/${project.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(itemListJsonLd) }}
      />
      <ProjectsIndexSection
        projects={filteredProjects}
        categories={categories}
        activeCategory={category}
        hasAnyProjects={projects.length > 0}
        githubUrl={githubLink?.url}
      />
    </>
  );
}

export default function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4">
          <RowSkeleton />
          <RowSkeleton />
          <RowSkeleton />
        </div>
      }
    >
      <ProjectsResults searchParams={searchParams} />
    </Suspense>
  );
}
