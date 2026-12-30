import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PublicTimelineEntry } from "@/types/portfolio.types";

type TimelineItemProps = {
  entry: PublicTimelineEntry;
  isFirst: boolean;
  isLast: boolean;
};

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function TimelineItem({ entry, isFirst, isLast }: TimelineItemProps) {
  const formattedDate = DATE_FORMATTER.format(new Date(entry.happenedOn));

  return (
    <li className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-4 sm:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,3fr)] sm:gap-6">
      <p className="hidden text-right text-[13px] font-medium text-text-secondary tabular-nums sm:block sm:pt-0.5">
        {formattedDate}
      </p>

      <div className="relative flex flex-col items-center">
        <span
          aria-hidden="true"
          className={cn(
            "z-10 mt-1.5 size-2.5 shrink-0 rounded-full border-2 border-primary",
            isFirst ? "bg-primary" : "bg-background",
          )}
        />
        {!isLast ? (
          <span
            aria-hidden="true"
            className="mt-1 w-0.5 flex-1 rounded-full bg-border"
          />
        ) : null}
      </div>

      <div className={cn("flex min-w-0 flex-col items-start gap-2", isLast ? "pb-0" : "pb-10")}>
        <p className="text-[13px] font-medium text-text-secondary tabular-nums sm:hidden">
          {formattedDate}
        </p>
        <h3 className="font-display text-[18px] leading-[1.3] font-semibold text-text-primary sm:text-[20px]">
          {entry.title}
        </h3>
        <p className="max-w-[60ch] text-base text-text-secondary">
          {entry.description}
        </p>
        {entry.project ? (
          <Button asChild variant="quiet" size="sm" className="-ml-3">
            <Link href={`/projects/${entry.project.slug}`}>
              View project
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </Button>
        ) : entry.linkUrl ? (
          <Button asChild variant="quiet" size="sm" className="-ml-3">
            <a
              href={entry.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open link for ${entry.title} (opens in a new tab)`}
            >
              View link
              <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </Button>
        ) : null}
      </div>
    </li>
  );
}
