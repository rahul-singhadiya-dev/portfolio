import Image from "next/image";
import { getCategoryLabel } from "@/lib/project-categories";
import { TransitionLink } from "@/components/transition-link";
import { RowMotion } from "@/app/(site)/_components/project-row/row-motion";
import { StatusDot } from "@/app/(site)/_components/status-dot";

function getInitials(title: string): string {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export interface ProjectRowItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  liveUrl: string | null;
  githubUrl: string | null;
  stack: string[];
  proofStatus?: "UNCHECKED" | "LIVE" | "OFFLINE";
  proofCheckedAt?: Date | string | null;
  images: Array<{
    url: string;
    alt: string;
    width: number;
    height: number;
  }>;
}

export function ProjectRow({
  project,
  index = 0,
  categoryLabels,
}: {
  project: ProjectRowItem;
  index?: number;
  categoryLabels?: Record<string, string>;
}) {
  const categoryLabel = getCategoryLabel(project.category, categoryLabels);
  const thumb = project.images[0];
  const visibleStack = project.stack.slice(0, 4);
  const overflowCount = Math.max(0, project.stack.length - 4);

  const showProof =
    Boolean(project.liveUrl) &&
    (project.proofStatus === "LIVE" || project.proofStatus === "OFFLINE");

  return (
    <RowMotion index={index}>
      <article className="group relative rounded-[var(--radius-tile)] bg-surface p-3 sm:p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[38%_1fr] sm:gap-5">
          <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-media)] bg-primary">
            {thumb ? (
              <Image
                src={thumb.url}
                alt={thumb.alt}
                width={thumb.width}
                height={thumb.height}
                sizes="(max-width: 640px) 100vw, 280px"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-on-primary">
                <span className="t-h2">{getInitials(project.title)}</span>
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="t-h3 text-text-primary">
                  <TransitionLink
                    href={`/projects/${project.slug}`}
                    aria-label={`${project.title}, ${categoryLabel}. Open project.`}
                    className="static after:absolute after:inset-0 after:content-['']"
                  >
                    <span className="relative inline-block">
                      {project.title}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-text-primary transition-transform duration-200 group-hover:scale-x-100"
                      />
                    </span>
                  </TransitionLink>
                </h3>

                <span className="t-caption inline-flex h-7 items-center rounded-[var(--radius-pill)] bg-background px-3 text-text-secondary">
                  {categoryLabel}
                </span>
              </div>

              <p className="t-body-sm mt-2 line-clamp-2 text-text-secondary">
                {project.tagline}
              </p>

              {showProof ? (
                <div className="mt-2">
                  <StatusDot
                    status={project.proofStatus === "LIVE" ? "live" : "offline"}
                    checkedAt={project.proofCheckedAt}
                  />
                </div>
              ) : null}
            </div>

            <div className="flex items-end justify-between gap-3">
              <p className="t-caption truncate text-text-secondary">
                {visibleStack.join("  ·  ")}
                {overflowCount > 0 ? `  +${overflowCount}` : ""}
              </p>

              <div className="relative z-10 flex shrink-0 items-center gap-2">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    title="GitHub"
                    className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-field)] bg-background text-text-primary transition-colors duration-200 hover:bg-primary hover:text-on-primary"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M9 19C4.5 20.5 4.5 16.5 3 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C20 8.2 19.5 7 18.7 6.1C19 5.3 19 4.2 18.6 3.3C18.6 3.3 17.5 3 15 4.7C13.1 4.2 10.9 4.2 9 4.7C6.5 3 5.4 3.3 5.4 3.3C5 4.2 5 5.3 5.3 6.1C4.5 7 4 8.2 4 9.5C4 14.1 6.7 15.2 9.5 15.5C8.9 16.1 8.9 16.7 9 17.5V21"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ) : null}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    title="Live demo"
                    className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-field)] bg-background text-text-primary transition-colors duration-200 hover:bg-primary hover:text-on-primary"
                  >
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M5 11L11 5M11 5H6M11 5V10"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </article>
    </RowMotion>
  );
}
