"use client";

import Link from "next/link";
import { EmptyState } from "@/components/feedback/empty-state";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { ProjectGrid } from "@/components/shared/projects/project-grid";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  ALL_ROLES_SLUG,
  roleReset,
  selectActiveRoleSlug,
} from "@/store/role-lens-slice";
import type { PublicProjectSummary } from "@/types/portfolio.types";

type FeaturedProjectsSectionProps = {
  heading: string;
  intro: string;
  projects: readonly PublicProjectSummary[];
};

export function FeaturedProjectsSection({
  heading,
  intro,
  projects,
}: FeaturedProjectsSectionProps) {
  const dispatch = useAppDispatch();
  const activeRoleSlug = useAppSelector(selectActiveRoleSlug);

  const featured = projects.filter((project) => project.isFeatured);
  const pool = featured.length > 0 ? featured : projects;
  const filtered =
    activeRoleSlug === ALL_ROLES_SLUG
      ? pool
      : pool.filter((project) =>
          project.developerRoles.some((role) => role.slug === activeRoleSlug),
        );

  const allProjectsHref =
    activeRoleSlug === ALL_ROLES_SLUG
      ? "/projects"
      : `/projects?role=${encodeURIComponent(activeRoleSlug)}`;

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="bg-background py-16 sm:py-24"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="featured-projects-heading"
          title={heading}
          intro={intro}
          action={
            <Button asChild variant="outline" size="sm">
              <Link href={allProjectsHref}>All projects</Link>
            </Button>
          }
        />

        <p className="sr-only" aria-live="polite">
          {`${filtered.length} ${filtered.length === 1 ? "project" : "projects"} shown`}
        </p>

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
