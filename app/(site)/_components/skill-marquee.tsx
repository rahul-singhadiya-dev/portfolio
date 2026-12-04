"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

export interface SkillItem {
  id: string;
  name: string;
}

function MarqueeTrack({
  items,
  direction,
  paused,
  tone,
}: {
  items: SkillItem[];
  direction: "left" | "right";
  paused: boolean;
  tone: "primary" | "secondary";
}) {
  const durationSeconds = Math.max(18, items.length * (direction === "left" ? 3.2 : 4));

  return (
    <div className="flex w-max select-none overflow-hidden">
      <div
        className="flex shrink-0 items-center gap-12 pr-12"
        style={{
          animation: `rs-marquee-${direction} ${durationSeconds}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {items.map((item, idx) => (
          <span
            key={`${item.id}-a-${idx}`}
            className={
              tone === "primary"
                ? "t-h2 whitespace-nowrap text-text-primary"
                : "t-h2 whitespace-nowrap text-text-secondary"
            }
          >
            {item.name}
          </span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="flex shrink-0 items-center gap-12 pr-12"
        style={{
          animation: `rs-marquee-${direction} ${durationSeconds}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {items.map((item, idx) => (
          <span
            key={`${item.id}-b-${idx}`}
            className={
              tone === "primary"
                ? "t-h2 whitespace-nowrap text-text-primary"
                : "t-h2 whitespace-nowrap text-text-secondary"
            }
          >
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SkillMarquee({ skills }: { skills: SkillItem[] }) {
  const reduced = useReducedMotion();
  const [userPaused, setUserPaused] = React.useState(false);
  const [hoverPaused, setHoverPaused] = React.useState(false);

  if (skills.length === 0) return null;

  if (reduced) {
    return (
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {skills.map((skill) => (
          <li key={skill.id} className="t-h3 text-text-primary">
            {skill.name}
          </li>
        ))}
      </ul>
    );
  }

  // Repeat short lists so both tracks fill wide viewports cleanly
  const repeated: SkillItem[] = [];
  while (repeated.length < 10) {
    repeated.push(...skills);
  }
  const rowTwo = [...repeated.slice(Math.floor(repeated.length / 2)), ...repeated.slice(0, Math.floor(repeated.length / 2))];
  const paused = userPaused || hoverPaused;

  return (
    <div>
      <style>{`
        @keyframes rs-marquee-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes rs-marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>

      <ul className="sr-only">
        {skills.map((skill) => (
          <li key={skill.id}>{skill.name}</li>
        ))}
      </ul>

      <m.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.64 }}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setHoverPaused(true)}
        onBlur={() => setHoverPaused(false)}
        className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden py-2"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent)",
        }}
      >
        <div className="flex flex-col gap-4">
          <MarqueeTrack
            items={repeated}
            direction="left"
            paused={paused}
            tone="primary"
          />
          <MarqueeTrack
            items={rowTwo}
            direction="right"
            paused={paused}
            tone="secondary"
          />
        </div>
      </m.div>

      <div className="mt-6">
        <Button
          type="button"
          variant="surface"
          size="sm"
          aria-pressed={userPaused}
          onClick={() => setUserPaused((p) => !p)}
        >
          {userPaused ? (
            <>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M5 3.5L12.5 8L5 12.5V3.5Z" fill="currentColor" />
              </svg>
              <span>Play skills</span>
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="4" y="3.5" width="2.5" height="9" rx="1" fill="currentColor" />
                <rect x="9.5" y="3.5" width="2.5" height="9" rx="1" fill="currentColor" />
              </svg>
              <span>Pause skills</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
