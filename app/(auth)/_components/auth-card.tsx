"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { RSMonogram } from "@/components/rs-monogram";
import { MOTION_DURATION, MOTION_EASING, MOTION_SPRING } from "@/lib/motion";

export function AuthCard({
  children,
  loading = false,
  shakeKey = 0,
}: {
  children: React.ReactNode;
  loading?: boolean;
  shakeKey?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <m.div
      key={shakeKey > 0 ? `shake-${shakeKey}` : "auth-card"}
      initial={
        shakeKey > 0 && !reduced
          ? { x: 0 }
          : reduced
            ? { opacity: 0 }
            : { opacity: 0, y: 32 }
      }
      animate={
        shakeKey > 0 && !reduced
          ? { x: [-8, 8, -4, 4, 0] }
          : { opacity: 1, y: 0 }
      }
      transition={
        shakeKey > 0
          ? { duration: MOTION_DURATION.base, ease: MOTION_EASING.outExpo }
          : MOTION_SPRING.soft
      }
      className="relative overflow-hidden rounded-[var(--radius-card)] bg-surface p-6 sm:p-12"
    >
      {loading ? (
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-0 h-[3px] overflow-hidden bg-background"
        >
          <div className="animate-progress-sweep h-full w-1/3 bg-primary" />
        </div>
      ) : null}

      <div className="mb-6">
        <RSMonogram size="md" href="/" />
      </div>

      {children}
    </m.div>
  );
}
