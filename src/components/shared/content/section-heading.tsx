import * as React from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  intro?: string;
  as?: "h1" | "h2";
  headingId?: string;
  action?: React.ReactNode;
  className?: string;
};

export function SectionHeading({
  title,
  intro,
  as = "h2",
  headingId,
  action,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const headingClass =
    as === "h1"
      ? "font-display text-[31px] leading-[1.1] font-bold tracking-[-0.02em] text-text-primary sm:text-[49px]"
      : "font-display text-[25px] leading-[1.15] font-semibold tracking-[-0.01em] text-text-primary sm:text-[31px] sm:tracking-[-0.02em]";

  return (
    <div
      className={cn(
        "flex flex-col gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-6",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        <HeadingTag id={headingId} className={headingClass}>
          {title}
        </HeadingTag>
        {intro ? (
          <p className="max-w-[60ch] text-base text-text-secondary sm:text-[17px]">
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="mt-2 shrink-0 sm:mt-0">{action}</div> : null}
    </div>
  );
}
