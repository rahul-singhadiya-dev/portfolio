"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function AdminSignOutButton() {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);

  async function handleSignOut() {
    setPending(true);
    try {
      await fetch("/api/auth/sign-out", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      toast.success("Signed out.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      setPending(false);
    }
  }

  return (
    <Button
      type="button"
      variant="surface"
      size="sm"
      disabled={pending}
      onClick={handleSignOut}
    >
      {pending ? "Signing out..." : "Sign out"}
    </Button>
  );
}

export function SessionBanner({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      className="mb-6 flex flex-col items-start justify-between gap-3 rounded-[var(--radius-tile)] bg-surface p-4 sm:flex-row sm:items-center"
    >
      <p className="t-body-sm text-warning">
        Your session expired. Sign in again to keep editing.
      </p>
      <Button asChild variant="primary" size="sm" className="w-full sm:w-auto">
        <Link href="/admin/login?from=admin">Sign in</Link>
      </Button>
    </div>
  );
}
