import { Skeleton } from "@/components/ui/skeleton";

export function ProjectEditorSectionSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading project editor">
      <Skeleton className="h-10 w-44" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
        <Skeleton className="aspect-[16/10] w-full rounded-[12px]" />
      </div>
    </div>
  );
}
