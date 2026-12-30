import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PublicDeveloperRole } from "@/types/portfolio.types";

type RoleFocusCardProps = {
  role: PublicDeveloperRole;
  hasPublishedProjects?: boolean;
};

export function RoleFocusCard({
  role,
  hasPublishedProjects = true,
}: RoleFocusCardProps) {
  return (
    <article className="group grid grid-cols-1 gap-3 border-t border-border py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-start sm:gap-6">
      <h3 className="relative inline-block w-fit font-display text-[20px] leading-[1.2] font-semibold tracking-[-0.01em] text-text-primary sm:text-[22px]">
        <span>{role.name}</span>
        <span
          aria-hidden="true"
          className="role-line block w-full origin-left scale-x-0 transition-transform duration-200 ease-[var(--ease-brand)] group-hover:scale-x-100 group-focus-within:scale-x-100"
        />
      </h3>

      <div className="flex min-w-0 flex-col items-start gap-3">
        <p className="max-w-[60ch] text-base text-text-secondary">
          {role.summary}
        </p>
        {hasPublishedProjects ? (
          <Button asChild variant="quiet" size="sm" className="-ml-3">
            <Link href={`/projects?role=${encodeURIComponent(role.slug)}`}>
              {`See ${role.name} projects`}
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </Button>
        ) : null}
      </div>
    </article>
  );
}
