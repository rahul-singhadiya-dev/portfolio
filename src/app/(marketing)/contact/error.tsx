"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function ContactError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <StatusMessage
      title="Contact links didn't load."
      description="Reload the page or try again."
      actionLabel="Try again"
      onAction={reset}
      role="alert"
    />
  );
}
