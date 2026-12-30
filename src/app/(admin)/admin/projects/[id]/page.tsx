import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { parseAdminProjectIdParam } from "@/app/(admin)/admin/projects/[id]/_lib/params";
import { listAdminDeveloperRoles } from "@/lib/data/uncached/developer-roles/admin-developer-roles";
import { getAdminProjectById } from "@/lib/data/uncached/projects/admin-project";
import { listAdminSkills } from "@/lib/data/uncached/skills/admin-skills";
import { ProjectEditorSection } from "@/sections/admin-projects/project-editor-section/project-editor-section";
import { ProjectEditorSectionSkeleton } from "@/sections/admin-projects/project-editor-section/project-editor-section-skeleton";

export const metadata: Metadata = { title: "Edit project" };

async function EditProjectContent({ params }: { params: Promise<{ id: string }> }) {
  const id = parseAdminProjectIdParam(await params);
  const [project, roles, skills] = await Promise.all([
    getAdminProjectById(id),
    listAdminDeveloperRoles(),
    listAdminSkills(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <ProjectEditorSection
      heading={`Edit ${project.title}`}
      roles={roles.map((r) => ({ id: r.id, name: r.name, slug: r.slug }))}
      skills={skills.map((s) => ({ id: s.id, name: s.name }))}
      initialValues={{
        id: project.id,
        title: project.title,
        slug: project.slug,
        tagline: project.tagline,
        summary: project.summary,
        problem: project.problem,
        solution: project.solution,
        challenges: project.challenges ?? "",
        repoUrl: project.repoUrl ?? "",
        demoUrl: project.demoUrl ?? "",
        coverUrl: project.coverUrl,
        coverPublicId: project.coverPublicId,
        isFeatured: project.isFeatured,
        isPublished: project.isPublished,
        sortOrder: project.sortOrder,
        developerRoleIds: project.developerRoles.map((r) => r.id),
        skillIds: project.skills.map((s) => s.id),
        images: project.images.map((img) => ({
          url: img.url,
          publicId: img.publicId,
          altText: img.altText,
          sortOrder: img.sortOrder,
        })),
      }}
    />
  );
}

export default function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ProjectEditorSectionSkeleton />}>
      <EditProjectContent params={params} />
    </Suspense>
  );
}
