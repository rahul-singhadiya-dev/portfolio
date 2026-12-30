import Link from "next/link";
import { Button } from "@/components/ui/button";

type StatusMessageProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref?: string;
  onAction?: () => void;
  role?: "status" | "alert";
};

export function StatusMessage({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  role,
}: StatusMessageProps) {
  return (
    <div
      role={role}
      className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 px-4 py-12 text-center"
    >
      <svg
        viewBox="0 0 64 64"
        width="48"
        height="48"
        className="size-12 text-text-primary"
        aria-hidden="true"
      >
        <path
          d="M8 48V16H15A8 8 0 0 1 15 32H8H14L23.24 48H48A8 8 0 0 0 48 32H44A8 8 0 0 1 44 16H56"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex max-w-[40ch] flex-col gap-3">
        <h1 className="font-display text-[31px] leading-[1.1] font-bold tracking-[-0.02em] text-text-primary sm:text-[42px]">
          {title}
        </h1>
        <p className="text-base text-text-secondary">{description}</p>
      </div>
      {onAction ? (
        <Button type="button" variant="primary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : actionHref ? (
        <Button asChild variant="primary" size="md">
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      ) : null}
    </div>
  );
}
