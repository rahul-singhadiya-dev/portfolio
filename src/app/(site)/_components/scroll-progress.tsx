"use client";

import { m, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      style={{
        scaleX: reduced ? scrollYProgress : smoothProgress,
        transformOrigin: "left",
      }}
      className="fixed left-0 right-0 top-0 z-50 h-[3px] bg-primary pointer-events-none"
    />
  );
}
