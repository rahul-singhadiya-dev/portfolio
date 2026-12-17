"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

export const Switch = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root
    ref={ref}
    className={cn(
      "peer inline-flex h-[30px] w-[52px] shrink-0 cursor-pointer items-center rounded-[var(--radius-pill)] border-[1.5px] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=unchecked]:border-border-field data-[state=unchecked]:bg-background",
      className,
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        "pointer-events-none block h-[22px] w-[22px] rounded-[var(--radius-pill)] transition-transform duration-200 data-[state=checked]:translate-x-[24px] data-[state=checked]:bg-on-primary data-[state=unchecked]:translate-x-[3px] data-[state=unchecked]:bg-text-primary",
      )}
    />
  </SwitchPrimitive.Root>
));
Switch.displayName = SwitchPrimitive.Root.displayName;
