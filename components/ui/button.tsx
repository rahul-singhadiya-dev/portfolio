"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "t-button inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[transform,background-color,color,border-color] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-on-primary hover:bg-primary-hover rounded-[var(--radius-pill)]",
        surface:
          "bg-surface text-text-primary hover:bg-primary hover:text-on-primary rounded-[var(--radius-pill)]",
        outline:
          "border-[1.5px] border-border-field bg-transparent text-text-primary hover:bg-surface rounded-[var(--radius-pill)]",
        ghost:
          "bg-transparent text-text-primary hover:bg-surface rounded-[var(--radius-pill)]",
        danger:
          "bg-transparent text-danger hover:bg-danger/10 rounded-[var(--radius-pill)]",
      },
      size: {
        sm: "h-[44px] px-4",
        md: "h-[52px] px-6",
        lg: "h-[60px] px-7",
        icon: "h-[44px] w-[44px] p-0 rounded-[var(--radius-field)]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
