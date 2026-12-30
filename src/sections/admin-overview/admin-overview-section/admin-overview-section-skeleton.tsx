import { Skeleton } from "@/components/ui/skeleton";

export function AdminOverviewSectionSkeleton() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-label="Loading overview">
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-11 w-28 rounded-full" />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-3 lg:col-span-2">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      </div>
    </div>
  );
}
