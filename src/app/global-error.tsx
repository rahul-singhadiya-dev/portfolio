"use client";

import { ErrorState } from "@/components/error-state";
import { RSMonogram } from "@/components/rs-monogram";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto flex min-h-dvh w-full max-w-[760px] flex-col px-6 py-8 sm:px-8">
          <RSMonogram size="sm" href="/" />
          <div className="my-auto py-16">
            <ErrorState variant="server-error" onAction={reset} />
          </div>
        </main>
      </body>
    </html>
  );
}
