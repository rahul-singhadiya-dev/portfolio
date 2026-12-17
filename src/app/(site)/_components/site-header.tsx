import { Suspense } from "react";
import { RSMonogram } from "@/components/rs-monogram";
import { ThemeToggle } from "@/components/theme-toggle";
import { NavPill } from "@/app/(site)/_components/nav-pill";

export function SiteHeader() {
  return (
    <header className="mb-4 w-full bg-background sm:mb-6">
      <a
        href="#main-content"
        className="t-button sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:h-[44px] focus:items-center focus:rounded-[var(--radius-pill)] focus:bg-primary focus:px-5 focus:text-on-primary"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-14 w-full max-w-[760px] items-center justify-between px-6 sm:h-[72px] sm:px-8 lg:px-0">
        <RSMonogram size="sm" href="/" />

        <div className="flex items-center gap-2 sm:gap-3">
          <Suspense fallback={<div className="hidden h-[44px] w-[300px] sm:block" />}>
            <NavPill />
          </Suspense>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
