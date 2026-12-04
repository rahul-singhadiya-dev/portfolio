import { Skeleton } from "@/components/ui/skeleton";

export function PanelSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      {Array.from({ length: rows }).map((_, idx) => (
        <Skeleton
          key={idx}
          className="h-16 w-full rounded-[var(--radius-tile)] bg-surface"
        />
      ))}
    </div>
  );
}
