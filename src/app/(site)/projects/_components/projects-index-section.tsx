import { buildCategoryLabelMap } from "@/lib/project-categories";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/app/(site)/_components/page-intro";
import {
  ProjectRow,
  type ProjectRowItem,
} from "@/app/(site)/_components/project-row/project-row";
import { ProjectsFilterBar } from "@/app/(site)/projects/_components/projects-filter-bar";
import type {
  ProjectFilterCategory,
  ProjectFilterRole,
} from "@/app/(site)/projects/_lib/search-params";

export function ProjectsIndexSection({
  projects,
  categories,
  activeCategory = "ALL",
  roles = [],
  activeRole = "ALL",
  hasAnyProjects = projects.length > 0,
  githubUrl,
}: {
  projects: ProjectRowItem[];
  categories: Array<{ slug: string; label: string }>;
  activeCategory?: ProjectFilterCategory;
  roles?: string[];
  activeRole?: ProjectFilterRole;
  hasAnyProjects?: boolean;
  githubUrl?: string;
}) {
  const categoryLabels = buildCategoryLabelMap(categories);
  const hasActiveFilter = activeCategory !== "ALL" || activeRole !== "ALL";

  return (
    <section aria-label="Projects">
      <PageIntro
        title="Projects"
        subtitle="What I've built so far. Each one has its own page."
      />

      {hasAnyProjects ? (
        <ProjectsFilterBar
          categories={categories}
          activeCategory={activeCategory}
          roles={roles}
          activeRole={activeRole}
        />
      ) : null}

      {projects.length === 0 ? (
        hasAnyProjects && hasActiveFilter ? (
          <EmptyState
            title="No matching projects yet."
            body="Try another filter or view every published project."
            actionLabel="Show all projects"
            actionHref="/projects"
          />
        ) : (
          <EmptyState
            title="Nothing shipped here yet."
            body="New projects land as they're finished. Check back soon, or find Rahul on GitHub."
            actionLabel={githubUrl ? "Visit GitHub" : undefined}
            actionHref={githubUrl}
            actionExternal
          />
        )
      ) : (
        <div className="flex flex-col gap-4">
          {projects.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              categoryLabels={categoryLabels}
            />
          ))}
        </div>
      )}
    </section>
  );
}
