import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandIcon } from "@/components/shared/social/brand-icon";
import { cn } from "@/lib/utils";
import type { PublicProjectSummary } from "@/types/portfolio.types";

type ProjectCardProps = {
  project: PublicProjectSummary;
  featuredWide?: boolean;
  className?: string;
};

const MAX_VISIBLE_SKILLS = 5;

export function ProjectCard({
  project,
  featuredWide = false,
  className,
}: ProjectCardProps) {
  const visibleSkills = project.skills.slice(0, MAX_VISIBLE_SKILLS);
  const hiddenSkillCount = Math.max(0, project.skills.length - MAX_VISIBLE_SKILLS);

  return (
    <article
      className={cn(
        "group relative flex flex-col gap-4 rounded-[12px]",
        featuredWide ? "sm:col-span-2" : "",
        className,
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex flex-col gap-4 rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-surface">
          {project.coverUrl ? (
            <Image
              src={project.coverUrl}
              alt={`${project.title} screenshot`}
              fill
              sizes={
                featuredWide
                  ? "(max-width: 639px) 100vw, 704px"
                  : "(max-width: 639px) 100vw, 342px"
              }
              className="object-cover transition-transform duration-300 ease-[var(--ease-brand)] group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6 text-center">
              <span className="font-display text-[22px] font-semibold tracking-[-0.02em] text-text-primary sm:text-[28px]">
                {project.title}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="relative inline-block w-fit font-display text-[20px] leading-[1.2] font-semibold tracking-[-0.01em] text-text-primary sm:text-[24px]">
            <span>{project.title}</span>
            <span
              aria-hidden="true"
              className="role-line block w-full origin-left scale-x-0 transition-transform duration-200 ease-[var(--ease-brand)] group-hover:scale-x-100 group-focus-within:scale-x-100"
            />
          </h3>
          <p className="line-clamp-2 max-w-[60ch] text-base text-text-secondary">
            {project.tagline}
          </p>
        </div>
      </Link>

      {visibleSkills.length > 0 ? (
        <ul className="flex flex-wrap items-center gap-2" aria-label="Skills used">
          {visibleSkills.map((skill) => (
            <li key={skill.id}>
              <Badge variant="neutral">{skill.name}</Badge>
            </li>
          ))}
          {hiddenSkillCount > 0 ? (
            <li>
              <Badge variant="outline">{`+${hiddenSkillCount}`}</Badge>
            </li>
          ) : null}
        </ul>
      ) : null}

      {project.repoUrl || project.demoUrl ? (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {project.repoUrl ? (
            <Button asChild variant="quiet" size="sm">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View code for ${project.title} (opens in a new tab)`}
              >
                <BrandIcon name="GITHUB" className="size-4" />
                Code
              </a>
            </Button>
          ) : null}
          {project.demoUrl ? (
            <Button asChild variant="quiet" size="sm">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${project.title} (opens in a new tab)`}
              >
                Live demo
                <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
