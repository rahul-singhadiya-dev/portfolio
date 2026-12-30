import { Suspense } from "react";
import type { Metadata } from "next";
import { BottomNav } from "@/components/layout/bottom-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { SkipLink } from "@/components/layout/skip-link";
import { TopNav } from "@/components/layout/top-nav";
import { StatusMessage } from "@/components/feedback/status-message";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you asked for isn't available.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <Suspense fallback={<div aria-hidden="true" className="h-14 w-full bg-background sm:h-16" />}>
        <TopNav />
      </Suspense>
      <main id="main-content" className="flex-1 bg-surface">
        <StatusMessage
          title="This page isn't here."
          description="It may have moved or been unpublished."
          actionLabel="See projects"
          actionHref="/projects"
        />
      </main>
      <SiteFooter links={[]} />
      <Suspense fallback={null}>
        <BottomNav />
      </Suspense>
    </>
  );
}
