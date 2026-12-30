"use client";

import { useTheme } from "next-themes";
import { Toaster as SonnerToaster, type ToasterProps } from "sonner";

export function Sonner(props: ToasterProps) {
  const { resolvedTheme } = useTheme();

  return (
    <SonnerToaster
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="bottom-right"
      duration={4000}
      className="mb-16 sm:mb-0"
      toastOptions={{
        classNames: {
          toast:
            "rounded-[12px] border border-border bg-surface-raised text-text-primary shadow-md font-sans text-[14px]",
          description: "text-text-secondary",
          success: "border-l-[3px] border-l-primary",
          error: "border-l-[3px] border-l-danger",
        },
      }}
      {...props}
    />
  );
}
