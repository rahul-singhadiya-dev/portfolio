import { Skeleton } from "@/components/ui/skeleton";

export function SettingsSkeleton() {
  return (
    <div className="flex max-w-[560px] flex-col gap-6" aria-hidden="true">
      <div className="rounded-[var(--radius-card)] bg-surface p-6">
        <Skeleton className="h-6 w-44" />
        <Skeleton className="mt-3 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-4/5" />
        <Skeleton className="mt-5 h-[52px] w-36 rounded-[var(--radius-pill)]" />
      </div>

      <div className="rounded-[var(--radius-card)] bg-surface p-6">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="mt-3 h-4 w-[240px]" />
        <Skeleton className="mt-5 h-[52px] w-28 rounded-[var(--radius-pill)]" />
      </div>
    </div>
  );
}
