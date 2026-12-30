"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type CopyEmailButtonProps = {
  email: string;
};

const COPIED_RESET_MS = 2000;

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Email copied");
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, COPIED_RESET_MS);
    } catch {
      toast.error("Couldn't copy. Select the address instead.");
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleCopy}
      aria-label="Copy email address"
      className="min-w-[116px]"
    >
      {copied ? (
        <>
          <Check className="size-4 text-success" strokeWidth={1.75} aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Copy email
        </>
      )}
    </Button>
  );
}
