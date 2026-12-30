"use client";

import { useState } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { Button } from "@/components/ui/button";
import {
  ProjectForm,
  type ProjectFormValues,
  type ProjectOption,
} from "@/sections/admin-projects/project-editor-section/parts/project-form";
import { ProjectPreview } from "@/sections/admin-projects/project-editor-section/parts/project-preview";
import type { PublicProjectSummary } from "@/types/portfolio.types";

type ProjectEditorSectionProps = {
  heading: string;
  initialValues: ProjectFormValues;
  roles: readonly ProjectOption[];
  skills: readonly ProjectOption[];
};

export function ProjectEditorSection({
  heading,
  initialValues,
  roles,
  skills,
}: ProjectEditorSectionProps) {
  const [preview, setPreview] = useState<PublicProjectSummary>({
    id: initialValues.id ?? "preview",
    title: initialValues.title || "Untitled project",
    slug: initialValues.slug || "untitled",
    tagline: initialValues.tagline || "Short project tagline.",
    summary: initialValues.summary,
    repoUrl: initialValues.repoUrl || null,
    demoUrl: initialValues.demoUrl || null,
    coverUrl: initialValues.coverUrl,
    isFeatured: initialValues.isFeatured,
    sortOrder: initialValues.sortOrder,
    completedOn: null,
    developerRoles: roles
      .filter((r) => initialValues.developerRoleIds.includes(r.id))
      .map((r) => ({ id: r.id, name: r.name, slug: r.slug ?? r.id })),
    skills: skills
      .filter((s) => initialValues.skillIds.includes(s.id))
      .map((s) => ({ id: s.id, name: s.name, iconKey: null })),
  });

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading
        title={heading}
        as="h1"
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/admin/projects">Back to projects</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
        <ProjectForm
          initialValues={initialValues}
          roles={roles}
          skills={skills}
          onPreviewChange={setPreview}
        />
        <ProjectPreview project={preview} />
      </div>
    </div>
  );
}
