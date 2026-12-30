import { Skeleton } from "@/components/ui/skeleton";

export function LinksEditorSectionSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading links editor">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-28 w-full rounded-[12px]" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}
