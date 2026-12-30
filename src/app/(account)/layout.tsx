import type { Metadata } from "next";
import Link from "next/link";
import { SkipLink } from "@/components/layout/skip-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AccountLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SkipLink />
      <header className="mx-auto flex h-14 w-full max-w-[768px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Singhadiya.dev home"
          className="inline-flex min-h-11 items-center gap-2 font-display text-[17px] font-bold tracking-[-0.02em] text-text-primary"
        >
          <svg viewBox="0 0 64 64" className="size-8 text-text-primary" aria-hidden="true">
            <path
              d="M8 48V16H15A8 8 0 0 1 15 32H8H14L23.24 48H48A8 8 0 0 0 48 32H44A8 8 0 0 1 44 16H56"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <ThemeToggle />
      </header>
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[392px] flex-1 flex-col justify-center px-4 py-12"
      >
        {children}
      </main>
    </div>
  );
}
