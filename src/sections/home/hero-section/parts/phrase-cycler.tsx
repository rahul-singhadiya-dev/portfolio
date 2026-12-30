"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";

type PhraseCyclerProps = {
  phrases: readonly string[];
};

const CYCLE_INTERVAL_MS = 2800;

export function PhraseCycler({ phrases }: PhraseCyclerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const canCycle = phrases.length > 1 && !prefersReducedMotion;
  const activePhrase = phrases[index % Math.max(1, phrases.length)] ?? "";

  useEffect(() => {
    if (!canCycle || isPaused || isHovered) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % phrases.length);
    }, CYCLE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [canCycle, isHovered, isPaused, phrases.length]);

  if (phrases.length === 0) {
    return null;
  }

  return (
    <div
      className="flex min-h-11 items-center gap-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <p className="sr-only">{phrases.join(", ")}</p>
      <div
        aria-hidden="true"
        className="relative flex min-h-[1.6em] flex-1 items-center overflow-hidden text-[13px] leading-[1.4] font-semibold tracking-[0.06em] text-text-secondary uppercase sm:text-[16px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activePhrase}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="block truncate"
          >
            {activePhrase}
          </motion.span>
        </AnimatePresence>
      </div>

      {phrases.length > 1 ? (
        <button
          type="button"
          onClick={() => setIsPaused((current) => !current)}
          aria-label={isPaused ? "Play phrases" : "Pause phrases"}
          className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-surface hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {isPaused ? (
            <Play className="size-4" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Pause className="size-4" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}
