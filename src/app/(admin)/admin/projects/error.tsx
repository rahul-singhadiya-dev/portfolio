"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function AdminProjectsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <StatusMessage
      title="Projects didn't load."
      description="Try loading them again."
      actionLabel="Try again"
      onAction={reset}
      role="alert"
    />
  );
}
