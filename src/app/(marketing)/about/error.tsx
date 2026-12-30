"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function AboutError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <StatusMessage
      title="Couldn't load this page."
      description="Try loading it again."
      actionLabel="Try again"
      onAction={reset}
      role="alert"
    />
  );
}
