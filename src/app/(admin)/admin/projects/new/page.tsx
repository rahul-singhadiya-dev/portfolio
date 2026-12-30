import { Suspense } from "react";
import type { Metadata } from "next";
import { listAdminDeveloperRoles } from "@/lib/data/uncached/developer-roles/admin-developer-roles";
import { listAdminSkills } from "@/lib/data/uncached/skills/admin-skills";
import { ProjectEditorSection } from "@/sections/admin-projects/project-editor-section/project-editor-section";
import { ProjectEditorSectionSkeleton } from "@/sections/admin-projects/project-editor-section/project-editor-section-skeleton";

export const metadata: Metadata = { title: "New project" };

async function NewProjectContent() {
  const [roles, skills] = await Promise.all([
    listAdminDeveloperRoles(),
    listAdminSkills(),
  ]);

  return (
    <ProjectEditorSection
      heading="New project"
      roles={roles.map((r) => ({ id: r.id, name: r.name, slug: r.slug }))}
      skills={skills.map((s) => ({ id: s.id, name: s.name }))}
      initialValues={{
        title: "",
        slug: "",
        tagline: "",
        summary: "",
        problem: "",
        solution: "",
        challenges: "",
        repoUrl: "",
        demoUrl: "",
        coverUrl: null,
        coverPublicId: null,
        isFeatured: false,
        isPublished: false,
        sortOrder: 0,
        developerRoleIds: [],
        skillIds: [],
        images: [],
      }}
    />
  );
}

export default function NewProjectPage() {
  return (
    <Suspense fallback={<ProjectEditorSectionSkeleton />}>
      <NewProjectContent />
    </Suspense>
  );
}
