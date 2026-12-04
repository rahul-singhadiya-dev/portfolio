"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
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
      variant="primary"
      size="md"
      disabled={pending}
      onClick={handleSignOut}
      className="w-full sm:w-auto"
    >
      {pending ? "Signing out..." : "Sign out"}
    </Button>
  );
}
