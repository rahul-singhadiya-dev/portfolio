import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/components/project-detail-view/project-detail-view";
import { getProjectBySlug } from "@/lib/data/cached/project";
import { getProjectCategories } from "@/lib/data/cached/projects";
import { getSiteUrl, serializeJsonLd } from "@/lib/metadata";
import { buildCategoryLabelMap } from "@/lib/project-categories";
import { StatusDot } from "@/app/(site)/_components/status-dot";
import { parseProjectParams } from "@/app/(site)/projects/[slug]/_lib/params";

export async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await parseProjectParams(params);
  const [project, categories] = await Promise.all([
    getProjectBySlug(slug),
    getProjectCategories(),
  ]);

  if (!project) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary.slice(0, 150),
    url: `${siteUrl}/projects/${project.slug}`,
    author: {
      "@type": "Person",
      name: "Rahul Singhadiya",
      url: siteUrl,
    },
  };

  const showProof =
    Boolean(project.liveUrl) &&
    (project.proofStatus === "LIVE" || project.proofStatus === "OFFLINE");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(creativeWorkJsonLd) }}
      />
      <ProjectDetailView
        project={project}
        categoryLabels={buildCategoryLabelMap(categories)}
        proofSlot={
          showProof ? (
            <StatusDot
              status={project.proofStatus === "LIVE" ? "live" : "offline"}
              checkedAt={project.proofCheckedAt}
            />
          ) : undefined
        }
      />
    </>
  );
}
