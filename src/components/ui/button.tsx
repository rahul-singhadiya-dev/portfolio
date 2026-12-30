import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[transform,background-color,color,border-color] duration-160 ease-[var(--ease-brand)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-contrast hover:bg-primary-hover",
        outline:
          "border border-border-control bg-transparent text-text-primary hover:bg-surface",
        quiet:
          "bg-transparent text-text-primary hover:bg-surface",
        icon:
          "border border-border-control bg-transparent text-text-primary hover:bg-surface",
      },
      size: {
        sm: "min-h-11 px-4 text-[13px] sm:min-h-9 sm:px-3.5",
        md: "min-h-11 px-5 text-[15px]",
        lg: "min-h-[52px] px-7 text-base",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
