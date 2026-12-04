import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-skeleton-pulse rounded-[var(--radius-field)] bg-background",
        className,
      )}
      {...props}
    />
  );
}
