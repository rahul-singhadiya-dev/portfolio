"use client";

import { ErrorState } from "@/components/error-state";
import { RSMonogram } from "@/components/rs-monogram";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[960px] flex-col px-6 py-8 sm:px-8">
      <RSMonogram size="sm" href="/" />
      <div className="my-auto py-16">
        <ErrorState variant="server-error" onAction={reset} />
      </div>
    </main>
  );
}
