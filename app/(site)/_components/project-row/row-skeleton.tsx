import { Skeleton } from "@/components/ui/skeleton";

export function RowSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-tile)] bg-surface p-3 sm:p-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[38%_1fr] sm:gap-5">
        <Skeleton className="aspect-[16/10] w-full rounded-[var(--radius-media)]" />

        <div className="flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-6 w-44" />
              <Skeleton className="h-7 w-20 rounded-[var(--radius-pill)]" />
            </div>
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-3/4" />
          </div>

          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-4 w-40" />
            <div className="flex gap-2">
              <Skeleton className="h-[44px] w-[44px]" />
              <Skeleton className="h-[44px] w-[44px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
