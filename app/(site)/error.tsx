"use client";

import { ErrorState } from "@/components/error-state";

export default function SiteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="py-16">
      <ErrorState variant="server-error" onAction={reset} />
    </div>
  );
}
