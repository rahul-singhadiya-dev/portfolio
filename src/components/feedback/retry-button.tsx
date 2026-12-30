"use client";

import { Button } from "@/components/ui/button";

export function RetryButton() {
  return (
    <Button
      type="button"
      variant="primary"
      size="md"
      onClick={() => window.location.reload()}
    >
      Retry
    </Button>
  );
}
