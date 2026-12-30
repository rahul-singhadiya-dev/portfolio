import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ResumeButtonProps = {
  available: boolean;
  className?: string;
};

export function ResumeButton({ available, className }: ResumeButtonProps) {
  if (!available) {
    return null;
  }

  return (
    <Button asChild variant="primary" size="md" className={cn("group w-full sm:w-auto", className)}>
      <a href="/api/resume">
        <Download
          className="size-4 transition-transform duration-160 ease-[var(--ease-brand)] group-hover:translate-y-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        Download resume
      </a>
    </Button>
  );
}
