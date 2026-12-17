"use client";

import { Button } from "@/components/ui/button";

export function PanelError({
  title = "Couldn't load this tab.",
  body = "Check your connection and try again.",
  onRetry,
}: {
  title?: string;
  body?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-[var(--radius-tile)] bg-surface p-6">
      <h2 className="t-h3 text-text-primary">{title}</h2>
      <p className="t-body-sm mt-2 text-text-secondary">{body}</p>
      {onRetry ? (
        <Button type="button" size="sm" onClick={onRetry} className="mt-4">
          Try again
        </Button>
      ) : null}
    </div>
  );
}
