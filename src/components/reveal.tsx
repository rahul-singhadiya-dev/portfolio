"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { MOTION_DURATION, MOTION_EASING, MOTION_SPRING } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  variant?: "rise" | "line" | "clip" | "pop";
  delay?: number;
  mount?: boolean;
  className?: string;
}

export function Reveal({
  children,
  variant = "rise",
  delay = 0,
  mount = false,
  className,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: MOTION_DURATION.instant }}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  if (variant === "line") {
    return (
      <div className="overflow-hidden">
        <m.div
          initial={{ y: "110%", opacity: 0 }}
          {...(mount
            ? { animate: { y: "0%", opacity: 1 } }
            : {
                whileInView: { y: "0%", opacity: 1 },
                viewport: { once: true, margin: "-40px" },
              })}
          transition={{
            duration: MOTION_DURATION.base,
            ease: MOTION_EASING.outExpo,
            delay,
          }}
          className={className}
        >
          {children}
        </m.div>
      </div>
    );
  }

  if (variant === "clip") {
    return (
      <m.div
        initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 }}
        {...(mount
          ? { animate: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } }
          : {
              whileInView: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 },
              viewport: { once: true, margin: "-40px" },
            })}
        transition={{
          duration: MOTION_DURATION.slow,
          ease: MOTION_EASING.outExpo,
          delay,
        }}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  if (variant === "pop") {
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.92 }}
        {...(mount
          ? { animate: { opacity: 1, scale: 1 } }
          : {
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true, margin: "-40px" },
            })}
        transition={{ ...MOTION_SPRING.pop, delay }}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      {...(mount
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "-40px" },
          })}
      transition={{
        duration: MOTION_DURATION.slow,
        ease: MOTION_EASING.outExpo,
        delay,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
