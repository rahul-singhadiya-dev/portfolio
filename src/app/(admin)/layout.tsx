import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminNav } from "@/components/layout/admin-nav";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { SkipLink } from "@/components/layout/skip-link";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s | Admin",
  },
  robots: { index: false, follow: false },
};

function AdminNavFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-16 w-full shrink-0 border-b border-border bg-background lg:h-dvh lg:w-[220px] lg:border-r lg:border-b-0"
    />
  );
}

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row">
      <SkipLink />
      <Suspense fallback={<AdminNavFallback />}>
        <AdminNav signOutSlot={<SignOutButton />} />
      </Suspense>
      <main
        id="main-content"
        className="mx-auto w-full max-w-[960px] flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        {children}
      </main>
    </div>
  );
}
