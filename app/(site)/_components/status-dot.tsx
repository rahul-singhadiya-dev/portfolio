"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type StatusKind = "available" | "live" | "checking" | "offline";

export function formatRelativeCheck(
  checkedAt: Date | string | null | undefined,
  nowMs?: number,
): string {
  if (!checkedAt || nowMs === undefined) return "Live";
  const date = typeof checkedAt === "string" ? new Date(checkedAt) : checkedAt;
  const diffSeconds = Math.round((date.getTime() - nowMs) / 1000);
  const abs = Math.abs(diffSeconds);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  let relative: string;
  if (abs < 60) {
    relative = "just now";
  } else if (abs < 3600) {
    relative = rtf.format(Math.round(diffSeconds / 60), "minute");
  } else if (abs < 86400) {
    relative = rtf.format(Math.round(diffSeconds / 3600), "hour");
  } else {
    relative = rtf.format(Math.round(diffSeconds / 86400), "day");
  }

  return `Live · checked ${relative}`;
}

interface StatusDotProps {
  status: StatusKind;
  label?: string;
  variant?: "bubble" | "inline";
  checkedAt?: Date | string | null;
  className?: string;
}

export function StatusDot({
  status,
  label,
  variant = "inline",
  checkedAt,
  className,
}: StatusDotProps) {
  const [nowMs, setNowMs] = React.useState<number | undefined>(undefined);

  React.useEffect(() => {
    if (status === "live" && checkedAt) {
      const id = setTimeout(() => setNowMs(Date.now()), 0);
      return () => clearTimeout(id);
    }
  }, [status, checkedAt]);

  const displayLabel =
    label ??
    (status === "available"
      ? "Open to work"
      : status === "live"
        ? formatRelativeCheck(checkedAt, nowMs)
        : status === "checking"
          ? "Checking..."
          : "Offline");

  const dot = (
    <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
      {status === "available" || status === "live" ? (
        <span
          aria-hidden="true"
          className="animate-status-ring absolute inset-0 rounded-full bg-success"
        />
      ) : null}
      <span
        className={cn(
          "relative h-2 w-2 rounded-full",
          status === "offline"
            ? "bg-danger"
            : status === "checking"
              ? "bg-text-secondary animate-pulse"
              : "bg-success",
        )}
      />
    </span>
  );

  if (variant === "bubble") {
    return (
      <span
        className={cn(
          "t-caption inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-pill)] bg-surface px-2.5 text-xs text-text-primary sm:h-8 sm:gap-2 sm:px-3 sm:text-[0.8125rem]",
          className,
        )}
      >
        {dot}
        <span>{displayLabel}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "t-caption inline-flex items-center gap-2 text-text-secondary",
        className,
      )}
    >
      {dot}
      <span>{displayLabel}</span>
    </span>
  );
}
