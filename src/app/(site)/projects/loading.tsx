import { Skeleton } from "@/components/ui/skeleton";
import { RowSkeleton } from "@/app/(site)/_components/project-row/row-skeleton";

export default function ProjectsLoading() {
  return (
    <div aria-hidden="true">
      <div className="mb-8 flex flex-col gap-3">
        <Skeleton className="h-12 w-48 bg-surface sm:h-14" />
        <Skeleton className="h-6 w-80 max-w-full bg-surface" />
      </div>

      <div className="flex flex-col gap-4">
        <RowSkeleton />
        <RowSkeleton />
        <RowSkeleton />
        <RowSkeleton />
      </div>
    </div>
  );
}
