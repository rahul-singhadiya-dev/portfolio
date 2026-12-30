"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function CaseStudyError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <StatusMessage
      title="This project didn't load."
      description="Try loading it again."
      actionLabel="Try again"
      onAction={reset}
      role="alert"
    />
  );
}
