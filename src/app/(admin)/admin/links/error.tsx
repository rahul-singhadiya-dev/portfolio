"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function AdminLinksError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <StatusMessage
      title="Couldn't load links and resume."
      description="Try loading them again."
      actionLabel="Try again"
      onAction={reset}
      role="alert"
    />
  );
}
