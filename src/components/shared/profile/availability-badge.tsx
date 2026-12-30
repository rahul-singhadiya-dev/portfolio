import { cn } from "@/lib/utils";
import type { AvailabilityStatusType } from "@/types/portfolio.types";

type AvailabilityBadgeProps = {
  status: AvailabilityStatusType;
  label: string;
  className?: string;
};

const DEFAULT_LABELS: Record<AvailabilityStatusType, string> = {
  OPEN_TO_WORK: "Open to work",
  INTERVIEWING: "Interviewing",
  NOT_AVAILABLE: "Not available",
};

const DOT_COLORS: Record<AvailabilityStatusType, string> = {
  OPEN_TO_WORK: "bg-success",
  INTERVIEWING: "bg-warning",
  NOT_AVAILABLE: "bg-text-secondary",
};

export function AvailabilityBadge({
  status,
  label,
  className,
}: AvailabilityBadgeProps) {
  const displayLabel = label.trim() || DEFAULT_LABELS[status];
  const isOpen = status === "OPEN_TO_WORK";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-background px-3 py-1.5 text-[13px] font-medium text-text-primary shadow-xs",
        className,
      )}
    >
      <span className="relative inline-flex size-2 shrink-0">
        {isOpen ? (
          <span
            aria-hidden="true"
            className="availability-pulse-ring absolute inset-0 rounded-full bg-success"
          />
        ) : null}
        <span
          aria-hidden="true"
          className={cn("relative inline-flex size-2 rounded-full", DOT_COLORS[status])}
        />
      </span>
      <span>{displayLabel}</span>
    </span>
  );
}
