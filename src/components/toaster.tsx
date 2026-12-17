"use client";

import { Sonner } from "@/components/ui/sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      duration={4000}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full sm:w-[360px] items-center justify-between gap-3 rounded-[var(--radius-tile)] bg-primary px-4 py-3.5 text-on-primary t-body-sm",
          title: "t-body-sm text-on-primary",
          description: "t-caption text-on-primary/80",
          actionButton:
            "t-button shrink-0 rounded-[var(--radius-pill)] bg-on-primary px-3 py-1.5 text-primary cursor-pointer",
          cancelButton:
            "t-button shrink-0 text-on-primary/80 hover:text-on-primary cursor-pointer",
        },
      }}
    />
  );
}
