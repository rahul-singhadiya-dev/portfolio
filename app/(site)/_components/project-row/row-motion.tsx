"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { MOTION_DURATION, MOTION_EASING, MOTION_SPRING } from "@/lib/motion";

export function RowMotion({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: MOTION_DURATION.slow,
        ease: MOTION_EASING.outExpo,
        delay: index * 0.06,
      }}
      whileHover={{ y: -3, transition: MOTION_SPRING.ui }}
      whileTap={{ scale: 0.99, transition: MOTION_SPRING.ui }}
    >
      {children}
    </m.div>
  );
}
