import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva("flex flex-col gap-3 rounded-[12px]", {
  variants: {
    variant: {
      flat: "bg-transparent",
      tinted: "bg-surface p-5 lg:p-6",
    },
  },
  defaultVariants: {
    variant: "flat",
  },
});

export type CardProps = React.ComponentProps<"div"> &
  VariantProps<typeof cardVariants>;

export function Card({ className, variant, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  );
}
