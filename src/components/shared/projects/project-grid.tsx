import { ProjectCard } from "@/components/shared/projects/project-card";
import type { PublicProjectSummary } from "@/types/portfolio.types";

type ProjectGridProps = {
  projects: readonly PublicProjectSummary[];
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  const hasOddCount = projects.length % 2 === 1;

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          featuredWide={hasOddCount && index === 0}
        />
      ))}
    </div>
  );
}
