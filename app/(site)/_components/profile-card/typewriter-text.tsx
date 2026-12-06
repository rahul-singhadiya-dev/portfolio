"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import {
  MOTION_DURATION,
  MOTION_EASING,
  TYPEWRITER_TIMING,
} from "@/lib/motion";

interface TypewriterTextProps {
  phrases: string[];
}

export function TypewriterText({ phrases }: TypewriterTextProps) {
  const reduced = useReducedMotion();
  const cleanPhrases = phrases.filter((p) => p.trim().length > 0);

  const [phraseIndex, setPhraseIndex] = React.useState(0);
  const [charCount, setCharCount] = React.useState(0);
  const [phase, setPhase] = React.useState<
    "delay" | "typing" | "holding" | "deleting" | "paused"
  >("delay");
  const [tabHidden, setTabHidden] = React.useState(false);

  React.useEffect(() => {
    function onVisibilityChange() {
      setTabHidden(document.hidden);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const activePhrase = cleanPhrases[phraseIndex] ?? "";
  const isSinglePhrase = cleanPhrases.length <= 1;

  React.useEffect(() => {
    if (reduced || tabHidden || cleanPhrases.length === 0) return;

    if (phase === "delay") {
      const t = setTimeout(() => setPhase("typing"), TYPEWRITER_TIMING.startDelayMs);
      return () => clearTimeout(t);
    }

    if (phase === "typing") {
      if (charCount < activePhrase.length) {
        const t = setTimeout(
          () => setCharCount((c) => c + 1),
          TYPEWRITER_TIMING.typeMs,
        );
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase("holding"), 0);
      return () => clearTimeout(t);
    }

    if (phase === "holding") {
      if (isSinglePhrase) return;
      const t = setTimeout(
        () => setPhase("deleting"),
        TYPEWRITER_TIMING.holdMs,
      );
      return () => clearTimeout(t);
    }

    if (phase === "deleting") {
      if (charCount > 0) {
        const t = setTimeout(
          () => setCharCount((c) => c - 1),
          TYPEWRITER_TIMING.deleteMs,
        );
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase("paused"), 0);
      return () => clearTimeout(t);
    }

    if (phase === "paused") {
      const t = setTimeout(() => {
        setPhraseIndex((idx) => (idx + 1) % cleanPhrases.length);
        setPhase("typing");
      }, TYPEWRITER_TIMING.pauseMs);
      return () => clearTimeout(t);
    }
  }, [
    activePhrase.length,
    charCount,
    cleanPhrases.length,
    isSinglePhrase,
    phase,
    reduced,
    tabHidden,
  ]);

  if (cleanPhrases.length === 0) {
    return null;
  }

  const displayed = reduced ? cleanPhrases[0] : activePhrase.slice(0, charCount);
  const isHolding = phase === "holding" && !reduced;

  return (
    <div className="min-h-[2.8em] sm:min-h-[1.4em]">
      <span className="sr-only">{cleanPhrases.join(", ")}.</span>
      <p
        aria-hidden="true"
        className="t-typed flex flex-wrap items-center text-on-card-secondary"
      >
        {displayed.split("").map((char, idx) =>
          reduced ? (
            <span key={`${phraseIndex}-${idx}`}>
              {char === " " ? "\u00A0" : char}
            </span>
          ) : (
            <m.span
              key={`${phraseIndex}-${idx}`}
              initial={{ opacity: 0, y: "0.4em" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.fast,
                ease: MOTION_EASING.outExpo,
              }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </m.span>
          ),
        )}
        {!reduced ? (
          <span
            className={
              isHolding
                ? "animate-caret-blink ml-0.5 inline-block h-[1.1em] w-[2px] bg-on-card"
                : "ml-0.5 inline-block h-[1.1em] w-[2px] bg-on-card"
            }
          />
        ) : null}
      </p>
    </div>
  );
}
