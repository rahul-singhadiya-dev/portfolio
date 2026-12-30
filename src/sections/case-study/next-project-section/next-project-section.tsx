"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { ProjectCard } from "@/components/shared/projects/project-card";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import {
  ALL_ROLES_SLUG,
  selectActiveRoleSlug,
} from "@/store/role-lens-slice";
import type { PublicProjectSummary } from "@/types/portfolio.types";

type NextProjectSectionProps = {
  currentSlug: string;
  projects: readonly PublicProjectSummary[];
};

export function NextProjectSection({
  currentSlug,
  projects,
}: NextProjectSectionProps) {
  const activeRoleSlug = useAppSelector(selectActiveRoleSlug);

  const matchingPool =
    activeRoleSlug === ALL_ROLES_SLUG
      ? projects
      : projects.filter((project) =>
          project.developerRoles.some((role) => role.slug === activeRoleSlug),
        );

  const pool = matchingPool.length > 1 ? matchingPool : projects;
  const currentIndex = pool.findIndex((project) => project.slug === currentSlug);
  const nextProject =
    pool.length > 1
      ? pool[(currentIndex + 1 + pool.length) % pool.length]
      : null;

  const activeRoleName =
    activeRoleSlug !== ALL_ROLES_SLUG
      ? nextProject?.developerRoles.find((r) => r.slug === activeRoleSlug)?.name
      : undefined;

  return (
    <section
      aria-labelledby="next-project-heading"
      className="border-t border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-7 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="next-project-heading"
          title={activeRoleName ? `Next in ${activeRoleName}` : "Next project"}
        />

        {nextProject && nextProject.slug !== currentSlug ? (
          <div className="sm:w-2/3">
            <ProjectCard project={nextProject} />
          </div>
        ) : (
          <Button asChild variant="outline" size="md" className="w-fit">
            <Link href="/projects">All projects</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
