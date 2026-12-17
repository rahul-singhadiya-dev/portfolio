import { Skeleton } from "@/components/ui/skeleton";

export function ProjectDetailSkeleton() {
  return (
    <div className="flex flex-col" aria-hidden="true">
      <Skeleton className="h-[44px] w-36 rounded-[var(--radius-pill)] bg-surface" />

      <Skeleton className="mt-8 h-7 w-24 rounded-[var(--radius-pill)] bg-surface" />

      <div className="mt-4 flex flex-col gap-3">
        <Skeleton className="h-10 w-3/4 bg-surface sm:h-14" />
        <Skeleton className="h-10 w-1/2 bg-surface sm:h-14" />
      </div>

      <div className="mt-5 flex max-w-[56ch] flex-col gap-2.5">
        <Skeleton className="h-5 w-full bg-surface" />
        <Skeleton className="h-5 w-5/6 bg-surface" />
        <Skeleton className="h-5 w-2/3 bg-surface" />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Skeleton className="h-[52px] w-full rounded-[var(--radius-pill)] bg-surface sm:w-36" />
        <Skeleton className="h-[52px] w-full rounded-[var(--radius-pill)] bg-surface sm:w-28" />
      </div>

      <Skeleton className="mt-16 aspect-[16/10] w-full rounded-[var(--radius-media)] bg-surface" />

      <div className="mt-16 flex flex-wrap gap-2">
        <Skeleton className="h-9 w-24 rounded-[var(--radius-pill)] bg-surface" />
        <Skeleton className="h-9 w-20 rounded-[var(--radius-pill)] bg-surface" />
        <Skeleton className="h-9 w-28 rounded-[var(--radius-pill)] bg-surface" />
      </div>
    </div>
  );
}
