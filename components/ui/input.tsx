"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "t-body flex h-[52px] w-full rounded-[var(--radius-field)] border-[1.5px] border-border-field bg-surface px-4 text-text-primary placeholder:text-text-secondary transition-colors focus-visible:border-text-primary disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";
