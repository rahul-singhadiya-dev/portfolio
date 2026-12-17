"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { StatusDot } from "@/app/(site)/_components/status-dot";
import { recheckLink } from "@/app/(admin)/admin/actions";

export function LinkProofControl({
  projectId,
  liveUrl,
  proofStatus,
  proofCheckedAt,
  disabled = false,
}: {
  projectId: string;
  liveUrl: string | null;
  proofStatus?: "UNCHECKED" | "LIVE" | "OFFLINE";
  proofCheckedAt?: Date | string | null;
  disabled?: boolean;
}) {
  const router = useRouter();
  const [checking, setChecking] = React.useState(false);

  if (!liveUrl) return null;

  async function handleRecheck() {
    setChecking(true);
    const res = await recheckLink({ projectId });
    setChecking(false);

    if (!res.ok) {
      toast.error(res.message);
      return;
    }

    if (res.data.proofStatus === "LIVE") {
      toast.success("Link is live.");
    } else {
      toast.error("Link is offline. It stays on your site; check the host.");
    }
    router.refresh();
  }

  return (
    <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-3">
      {checking ? (
        <StatusDot status="checking" />
      ) : proofStatus === "LIVE" ? (
        <StatusDot status="live" checkedAt={proofCheckedAt} />
      ) : proofStatus === "OFFLINE" ? (
        <StatusDot status="offline" />
      ) : (
        <span className="t-caption text-text-secondary">Not checked yet</span>
      )}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled || checking}
        onClick={handleRecheck}
        className="px-2"
      >
        {checking ? "Checking..." : "Re-check now"}
      </Button>
    </div>
  );
}
