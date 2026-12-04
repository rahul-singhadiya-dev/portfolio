import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title: string;
  body: string;
  actionLabel?: string;
  actionHref?: string;
  actionExternal?: boolean;
  onAction?: () => void;
}

export function EmptyState({
  title,
  body,
  actionLabel,
  actionHref,
  actionExternal = false,
  onAction,
}: EmptyStateProps) {
  return (
    <Reveal>
      <div className="rounded-[var(--radius-tile)] bg-surface p-6">
        <Reveal variant="line" mount>
          <h2 className="t-h3 text-text-primary">{title}</h2>
        </Reveal>
        <Reveal variant="line" delay={0.06} mount>
          <p className="t-body-sm mt-2 max-w-[56ch] text-text-secondary">
            {body}
          </p>
        </Reveal>
        {actionLabel && (actionHref || onAction) ? (
          <div className="mt-5">
            {actionHref ? (
              <Button asChild size="md" className="w-full sm:w-auto">
                {actionExternal ? (
                  <a
                    href={actionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {actionLabel}
                  </a>
                ) : (
                  <Link href={actionHref}>{actionLabel}</Link>
                )}
              </Button>
            ) : (
              <Button
                type="button"
                size="md"
                onClick={onAction}
                className="w-full sm:w-auto"
              >
                {actionLabel}
              </Button>
            )}
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}
