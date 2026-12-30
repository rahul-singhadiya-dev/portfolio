import { ProjectCard } from "@/components/shared/projects/project-card";
import { Card } from "@/components/ui/card";
import type { PublicProjectSummary } from "@/types/portfolio.types";

export function ProjectPreview({ project }: { project: PublicProjectSummary }) {
  return (
    <Card variant="tinted" className="gap-4 lg:sticky lg:top-8">
      <p className="text-[13px] font-semibold text-text-secondary">Preview</p>
      <ProjectCard project={project} />
    </Card>
  );
}
