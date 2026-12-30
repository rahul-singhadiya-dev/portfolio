"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function AdminContentError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <StatusMessage
      title="Couldn't load site content."
      description="Try loading it again."
      actionLabel="Try again"
      onAction={reset}
      role="alert"
    />
  );
}
