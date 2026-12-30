import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedProjectBySlug } from "@/lib/data/cached/projects/project";
import { listPublishedProjects } from "@/lib/data/cached/projects/projects";
import { parseProjectSlugParam } from "@/app/(marketing)/projects/[slug]/_lib/params";
import { CaseGallerySection } from "@/sections/case-study/case-gallery-section/case-gallery-section";
import { CaseHeaderSection } from "@/sections/case-study/case-header-section/case-header-section";
import { CaseStorySection } from "@/sections/case-study/case-story-section/case-story-section";
import { NextProjectSection } from "@/sections/case-study/next-project-section/next-project-section";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await listPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const slug = parseProjectSlugParam(await params);
  const project = await getPublishedProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${project.title}: case study by Rahul Singhadiya`.slice(0, 60);
  const description = project.summary.slice(0, 155);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const slug = parseProjectSlugParam(await params);
  const [project, allProjects] = await Promise.all([
    getPublishedProjectBySlug(slug),
    listPublishedProjects(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <>
      <CaseHeaderSection project={project} />
      <CaseStorySection
        problem={project.problem}
        solution={project.solution}
        challenges={project.challenges}
      />
      <CaseGallerySection images={project.images} />
      <NextProjectSection currentSlug={project.slug} projects={allProjects} />
    </>
  );
}
