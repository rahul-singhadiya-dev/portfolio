"use client";

import { Button } from "@/components/ui/button";

export function RetryButton() {
  return (
    <Button
      type="button"
      variant="primary"
      size="md"
      onClick={() => window.location.reload()}
      style={{
        padding: "10px 24px",
        borderRadius: "9999px",
        fontSize: "14px",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      Retry
    </Button>
  );
}
