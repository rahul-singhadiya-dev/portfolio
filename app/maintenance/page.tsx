import type { Metadata } from "next";
import { ErrorState } from "@/components/error-state";
import { RSMonogram } from "@/components/rs-monogram";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Back soon | Rahul Singhadiya",
  description:
    "Rahul Singhadiya's portfolio is being updated and will be back in a few minutes.",
  noIndex: true,
});

export default function MaintenancePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[760px] flex-col px-6 py-8 sm:px-8">
      <RSMonogram size="sm" />
      <div className="my-auto py-16">
        <ErrorState variant="maintenance" actionHref="/" />
      </div>
    </main>
  );
}
