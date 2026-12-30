import { Skeleton } from "@/components/ui/skeleton";

export function AdminProjectListSectionSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading projects">
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-10 w-36" />
        <Skeleton className="h-11 w-32 rounded-full" />
      </div>
      <div className="flex flex-col gap-3">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    </div>
  );
}
