import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { ErrorState } from "@/components/error-state";
import { RSMonogram } from "@/components/rs-monogram";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Page not found | Rahul Singhadiya",
  description: "This page doesn't exist on Rahul Singhadiya's portfolio.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[760px] flex-col px-6 py-8 sm:px-8">
      <div className="flex flex-col items-start gap-6">
        <RSMonogram size="sm" href="/" />
        <BackLink href="/projects" label="All projects" useTransition={false} />
      </div>

      <div className="my-auto py-16">
        <ErrorState variant="not-found" actionHref="/" />
      </div>
    </main>
  );
}
