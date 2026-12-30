import Link from "next/link";
import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
};

export function EmptyState({
  message,
  actionLabel,
  onAction,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-[12px] bg-surface p-8 sm:p-10">
      <p className="max-w-[52ch] text-base text-text-secondary">{message}</p>
      {actionLabel && onAction ? (
        <Button type="button" variant="outline" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
      {actionLabel && !onAction && actionHref ? (
        <Button asChild variant="outline" size="md">
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      ) : null}
    </div>
  );
}
