"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { m, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { MOTION_DURATION, MOTION_EASING, MOTION_SPRING } from "@/lib/motion";
import { setPublishState } from "@/app/(admin)/admin/actions";

export function DraftBadge() {
  const reduced = useReducedMotion();

  return (
    <m.span
      initial={reduced ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={MOTION_SPRING.pop}
      className="t-caption inline-flex h-7 items-center gap-1.5 rounded-[var(--radius-pill)] border-[1.5px] border-border-field px-2.5 text-text-primary"
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full border border-border-field"
      />
      <span>Draft</span>
    </m.span>
  );
}

export function DraftBanner({ projectId }: { projectId: string }) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [publishing, setPublishing] = React.useState(false);

  async function handlePublish() {
    setPublishing(true);
    const res = await setPublishState({
      entity: "project",
      id: projectId,
      published: true,
    });
    setPublishing(false);

    if (!res.ok) {
      toast.error("Couldn't update. Try again.");
      return;
    }

    toast.success("Published.");
    router.refresh();
  }

  return (
    <m.div
      initial={reduced ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION_DURATION.base,
        ease: MOTION_EASING.outExpo,
      }}
      className="flex flex-col items-start justify-between gap-4 rounded-[var(--radius-tile)] bg-surface p-4 sm:flex-row sm:items-center"
    >
      <p className="t-body-sm text-text-primary">
        Draft: only you can see this page.
      </p>
      <Button
        type="button"
        variant="primary"
        size="sm"
        disabled={publishing}
        onClick={handlePublish}
        className="w-full sm:w-auto"
      >
        {publishing ? "Publishing..." : "Publish"}
      </Button>
    </m.div>
  );
}
