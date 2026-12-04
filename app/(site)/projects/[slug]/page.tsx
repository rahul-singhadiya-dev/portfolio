import { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectDetailSkeleton } from "@/components/project-detail-view/project-detail-skeleton";
import { getProjectBySlug } from "@/lib/data/cached/project";
import { buildPageMetadata } from "@/lib/metadata";
import { ProjectDetailContent } from "@/app/(site)/projects/[slug]/_components/project-detail-content";
import { safeParseProjectSlug } from "@/app/(site)/projects/[slug]/_lib/params";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = safeParseProjectSlug(rawSlug);
  if (!slug) return {};

  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return buildPageMetadata({
    title: `${project.title} | Project by Rahul Singhadiya`,
    description: project.summary.slice(0, 150),
    canonical: `/projects/${slug}`,
    image: `/projects/${slug}/opengraph-image`,
  });
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectDetailSkeleton />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
