"use client";

import { StatusMessage } from "@/components/feedback/status-message";

export default function RootError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="flex min-h-dvh flex-1 flex-col bg-background">
      <StatusMessage
        title="Something broke on this page."
        description="Try loading it again."
        actionLabel="Try again"
        onAction={reset}
        role="alert"
      />
    </main>
  );
}
