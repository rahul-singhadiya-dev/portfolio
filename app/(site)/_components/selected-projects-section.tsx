import { Reveal } from "@/components/reveal";
import {
  ProjectRow,
  type ProjectRowItem,
} from "@/app/(site)/_components/project-row/project-row";
import { SectionLink } from "@/app/(site)/_components/section-link";

export function SelectedProjectsSection({
  projects,
}: {
  projects: ProjectRowItem[];
}) {
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="selected-work-heading" className="mt-24 sm:mt-32">
      <Reveal variant="line">
        <h2 id="selected-work-heading" className="t-h2 text-text-primary">
          Selected work
        </h2>
      </Reveal>

      <div className="mt-6 flex flex-col gap-4">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="mt-8">
        <SectionLink href="/projects" label="All projects" />
      </div>
    </section>
  );
}
