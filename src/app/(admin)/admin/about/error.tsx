"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function AdminAboutError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <StatusMessage
      title="Couldn't load the about editor."
      description="Try loading it again."
      actionLabel="Try again"
      onAction={reset}
      role="alert"
    />
  );
}
