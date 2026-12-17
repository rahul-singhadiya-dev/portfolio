"use client";

import * as React from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import type { SkillRoleGroup } from "@/lib/role-skills";
import { MOTION_DURATION, MOTION_EASING } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SkillExplorer({
  categories,
}: {
  categories: SkillRoleGroup[];
}) {
  const [activeId, setActiveId] = React.useState(categories[0]?.id ?? "");
  const reduced = useReducedMotion();

  const active =
    categories.find((category) => category.id === activeId) ?? categories[0];

  if (!active) return null;

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-border-field/15 bg-surface">
      <div className="flex flex-col md:flex-row">
        <div
          role="tablist"
          aria-label="Skill roles"
          aria-orientation="vertical"
          className="flex shrink-0 flex-row gap-1.5 overflow-x-auto border-b border-border-field/15 p-3 md:w-[250px] md:flex-col md:border-b-0 md:border-r md:p-4"
        >
          {categories.map((category) => {
            const isSelected = category.id === active.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`skill-tab-${category.id}`}
                aria-selected={isSelected}
                aria-controls={`skill-panel-${category.id}`}
                onClick={() => setActiveId(category.id)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-[10px] px-3.5 py-3 text-left text-sm transition-colors duration-150 focus-visible:outline-2",
                  isSelected
                    ? "bg-primary font-medium text-on-primary"
                    : "text-text-secondary hover:bg-background/70 hover:text-text-primary",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs tabular-nums",
                    isSelected ? "text-on-primary/70" : "text-text-secondary/70",
                  )}
                >
                  {category.number}
                </span>
                <span className="whitespace-nowrap">{category.label}</span>
              </button>
            );
          })}
        </div>

        <div className="min-w-0 flex-1 p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={active.id}
              role="tabpanel"
              id={`skill-panel-${active.id}`}
              aria-labelledby={`skill-tab-${active.id}`}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{
                duration: MOTION_DURATION.fast,
                ease: MOTION_EASING.outExpo,
              }}
            >
              <ul
                aria-label={`${active.label} skills`}
                className="flex flex-wrap gap-2.5"
              >
                {active.skills.map((skill) => (
                  <li
                    key={skill}
                    className="t-body-sm rounded-[var(--radius-pill)] border border-border-field/20 bg-background px-4 py-2 font-medium text-text-primary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
