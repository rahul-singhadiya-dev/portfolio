import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandIcon } from "@/components/shared/social/brand-icon";
import type { PublicProjectDetail } from "@/types/portfolio.types";

type CaseHeaderSectionProps = {
  project: PublicProjectDetail;
};

export function CaseHeaderSection({ project }: CaseHeaderSectionProps) {
  return (
    <section className="bg-background pt-10 pb-12 sm:pt-16 sm:pb-16">
      <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full pr-3 text-[13px] font-semibold text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
          All projects
        </Link>

        <div className="flex flex-col gap-3">
          <h1 className="font-display text-[31px] leading-[1.1] font-bold tracking-[-0.02em] text-text-primary sm:text-[49px]">
            {project.title}
          </h1>
          <p className="max-w-[60ch] text-[18px] leading-[1.4] text-text-secondary sm:text-[20px]">
            {project.tagline}
          </p>
        </div>

        <p className="max-w-[68ch] text-base text-text-primary sm:text-[17px]">
          {project.summary}
        </p>

        {project.skills.length > 0 ? (
          <ul className="flex flex-wrap items-center gap-2" aria-label="Tech stack">
            {project.skills.map((skill) => (
              <li key={skill.id}>
                <Badge variant="neutral">{skill.name}</Badge>
              </li>
            ))}
          </ul>
        ) : null}

        {project.demoUrl || project.repoUrl ? (
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            {project.demoUrl ? (
              <Button asChild variant="primary" size="md" className="w-full sm:w-auto">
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
            {project.repoUrl ? (
              <Button asChild variant="outline" size="md" className="w-full sm:w-auto">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View code for ${project.title} (opens in a new tab)`}
                >
                  <BrandIcon name="GITHUB" className="size-4" />
                  View code
                </a>
              </Button>
            ) : null}
          </div>
        ) : null}

        {project.coverUrl ? (
          <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-surface">
            <Image
              src={project.coverUrl}
              alt={`${project.title} screenshot`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 704px"
              className="object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
