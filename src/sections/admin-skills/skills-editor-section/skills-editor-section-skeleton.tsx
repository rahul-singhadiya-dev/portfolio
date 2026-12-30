import { Skeleton } from "@/components/ui/skeleton";

export function SkillsEditorSectionSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading skills editor">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-11 w-56" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}
