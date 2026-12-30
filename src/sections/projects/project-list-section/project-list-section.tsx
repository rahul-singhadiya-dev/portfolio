"use client";

import { Suspense } from "react";
import { EmptyState } from "@/components/feedback/empty-state";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { ProjectGrid } from "@/components/shared/projects/project-grid";
import { RoleFilter } from "@/components/shared/roles/role-filter";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  ALL_ROLES_SLUG,
  roleReset,
  selectActiveRoleSlug,
} from "@/store/role-lens-slice";
import type {
  PublicDeveloperRole,
  PublicProjectSummary,
} from "@/types/portfolio.types";

type ProjectListSectionProps = {
  heading: string;
  intro: string;
  roles: readonly PublicDeveloperRole[];
  projects: readonly PublicProjectSummary[];
};

function RoleFilterFallback() {
  return <div className="min-h-11 w-full" aria-hidden="true" />;
}

export function ProjectListSection({
  heading,
  intro,
  roles,
  projects,
}: ProjectListSectionProps) {
  const dispatch = useAppDispatch();
  const activeRoleSlug = useAppSelector(selectActiveRoleSlug);

  const filtered =
    activeRoleSlug === ALL_ROLES_SLUG
      ? projects
      : projects.filter((project) =>
          project.developerRoles.some((role) => role.slug === activeRoleSlug),
        );

  const countText = `${filtered.length} ${filtered.length === 1 ? "project" : "projects"} shown`;

  return (
    <section
      aria-labelledby="projects-heading"
      className="bg-background pt-12 pb-20 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="projects-heading" title={heading} intro={intro} as="h1" />

        {roles.length > 0 ? (
          <Suspense fallback={<RoleFilterFallback />}>
            <RoleFilter roles={roles} syncUrl layoutGroupId="projects-page" />
          </Suspense>
        ) : null}

        <p className="text-[13px] text-text-secondary tabular-nums" aria-live="polite">
          {countText}
        </p>

        <h2 className="sr-only">Results</h2>

        {filtered.length > 0 ? (
          <ProjectGrid projects={filtered} />
        ) : (
          <EmptyState
            message="No projects for this role yet."
            actionLabel="Show all projects"
            onAction={() => dispatch(roleReset())}
          />
        )}
      </div>
    </section>
  );
}
