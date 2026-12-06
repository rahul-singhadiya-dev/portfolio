"use client";

import * as React from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { MOTION_DURATION, MOTION_EASING, MOTION_SPRING } from "@/lib/motion";

function subscribeHover(callback: () => void) {
  const mql = window.matchMedia("(hover: hover)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getHoverSnapshot() {
  return window.matchMedia("(hover: hover)").matches;
}

export function CardTilt({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const canHover = React.useSyncExternalStore(
    subscribeHover,
    getHoverSnapshot,
    () => false,
  );

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, MOTION_SPRING.soft);
  const rotateY = useSpring(rotateYRaw, MOTION_SPRING.soft);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduced || !canHover || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateXRaw.set(-py * 7);
    rotateYRaw.set(px * 7);
  }

  function handlePointerLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  if (reduced) {
    return (
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: MOTION_DURATION.instant }}
      >
        {children}
      </m.div>
    );
  }

  return (
    <div style={{ perspective: 1200 }}>
      <m.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: MOTION_DURATION.slow,
          ease: MOTION_EASING.outExpo,
        }}
        style={canHover ? { rotateX, rotateY } : undefined}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {children}
      </m.div>
    </div>
  );
}
