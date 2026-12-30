import { Skeleton } from "@/components/ui/skeleton";

export function ContentEditorSectionSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading site content editor">
      <Skeleton className="h-10 w-44" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-20 w-full" />
    </div>
  );
}
