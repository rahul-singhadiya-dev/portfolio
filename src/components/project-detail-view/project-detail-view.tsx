import Image from "next/image";
import { getCategoryLabel } from "@/lib/project-categories";
import { BackLink } from "@/components/back-link";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

function getInitials(title: string): string {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export interface ProjectDetailData {
  slug: string;
  title: string;
  summary: string;
  category: string;
  liveUrl: string | null;
  githubUrl: string | null;
  stack: string[];
  images: Array<{
    id: string;
    url: string;
    alt: string;
    width: number;
    height: number;
  }>;
}

interface ProjectDetailViewProps {
  project: ProjectDetailData;
  categoryLabels?: Record<string, string>;
  backHref?: string;
  backLabel?: string;
  useTransitionBack?: boolean;
  bannerSlot?: React.ReactNode;
  proofSlot?: React.ReactNode;
}

export function ProjectDetailView({
  project,
  categoryLabels,
  backHref = "/projects",
  backLabel = "All projects",
  useTransitionBack = true,
  bannerSlot,
  proofSlot,
}: ProjectDetailViewProps) {
  const categoryLabel = getCategoryLabel(project.category, categoryLabels);
  const [leadImage, ...restImages] = project.images;

  return (
    <article className="flex flex-col">
      {bannerSlot ? <div className="mb-6">{bannerSlot}</div> : null}

      <div className="mb-8">
        <BackLink
          href={backHref}
          label={backLabel}
          useTransition={useTransitionBack}
        />
      </div>

      <header className="flex flex-col items-start">
        <Reveal variant="pop" mount>
          <span className="t-caption inline-flex h-7 items-center rounded-[var(--radius-pill)] bg-surface px-3 text-text-secondary">
            {categoryLabel}
          </span>
        </Reveal>

        <Reveal variant="line" delay={0.04} mount>
          <h1 className="t-h1 mt-4 text-text-primary">{project.title}</h1>
        </Reveal>

        <Reveal variant="line" delay={0.1} mount>
          <p className="t-body-lg mt-4 max-w-[56ch] text-text-secondary">
            {project.summary}
          </p>
        </Reveal>

        {project.liveUrl || project.githubUrl || proofSlot ? (
          <Reveal delay={0.16} mount className="mt-6 w-full sm:w-auto">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {project.liveUrl ? (
                <Button asChild variant="primary" size="md" className="w-full sm:w-auto">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Live demo</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 11L11 5M11 5H6M11 5V10"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </Button>
              ) : null}

              {project.githubUrl ? (
                <Button asChild variant="surface" size="md" className="w-full sm:w-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </Button>
              ) : null}

              {proofSlot ? <div className="sm:ml-1">{proofSlot}</div> : null}
            </div>
          </Reveal>
        ) : null}
      </header>

      <section className="mt-10 flex flex-col gap-6 sm:mt-16" aria-label="Project screenshots">
        {leadImage ? (
          <Reveal variant="clip" mount>
            <div className="overflow-hidden rounded-[var(--radius-media)] bg-surface">
              <Image
                src={leadImage.url}
                alt={leadImage.alt}
                width={leadImage.width}
                height={leadImage.height}
                priority
                sizes="(max-width: 760px) 100vw, 760px"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Reveal>
        ) : (
          <Reveal variant="clip" mount>
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-[var(--radius-media)] bg-primary text-on-primary">
              <span className="t-h2">{getInitials(project.title)}</span>
            </div>
          </Reveal>
        )}

        {restImages.length > 0 ? (
          <div
            className={
              restImages.length === 2
                ? "grid grid-cols-1 gap-6 sm:grid-cols-2"
                : "grid grid-cols-1 gap-6"
            }
          >
            {restImages.map((image, idx) => (
              <Reveal key={image.id} variant="clip" delay={idx * 0.06}>
                <div className="overflow-hidden rounded-[var(--radius-media)] bg-surface">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={
                      restImages.length === 2
                        ? "(max-width: 640px) 100vw, 368px"
                        : "(max-width: 760px) 100vw, 760px"
                    }
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        ) : null}
      </section>

      {project.stack.length > 0 ? (
        <section className="mt-16" aria-label="Technology stack">
          <Reveal variant="line">
            <h2 className="t-h3 text-text-primary">Built with</h2>
          </Reveal>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech, idx) => (
              <li key={tech}>
                <Reveal variant="pop" delay={idx * 0.03}>
                  <span className="t-body-sm inline-flex h-9 items-center rounded-[var(--radius-pill)] bg-surface px-4 text-text-primary">
                    {tech}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
