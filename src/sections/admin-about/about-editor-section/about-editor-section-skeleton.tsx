import { Skeleton } from "@/components/ui/skeleton";

export function AboutEditorSectionSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading about editor">
      <Skeleton className="h-10 w-36" />
      <Skeleton className="h-11 w-64" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}
