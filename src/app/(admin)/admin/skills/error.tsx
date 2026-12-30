"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function AdminSkillsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <StatusMessage
      title="Couldn't load skills and roles."
      description="Try loading them again."
      actionLabel="Try again"
      onAction={reset}
      role="alert"
    />
  );
}
