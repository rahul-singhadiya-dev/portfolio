"use client";

import { m } from "motion/react";
import { MOTION_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type AdminTabKey = "profile" | "about" | "projects" | "skills" | "links";

const TABS: Array<{ key: AdminTabKey; label: string }> = [
  { key: "profile", label: "Profile" },
  { key: "about", label: "About" },
  { key: "projects", label: "Projects" },
  { key: "skills", label: "Skills" },
  { key: "links", label: "Social links" },
];

export function EntityTabs({
  activeTab,
  onSelectTab,
}: {
  activeTab: AdminTabKey;
  onSelectTab: (tab: AdminTabKey) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Admin sections"
      className="flex snap-x items-center gap-1 overflow-x-auto rounded-[var(--radius-pill)] bg-surface p-1"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectTab(tab.key)}
            className={cn(
              "t-button relative inline-flex h-[44px] shrink-0 snap-start items-center rounded-[var(--radius-pill)] px-4 transition-colors cursor-pointer",
              isActive
                ? "text-on-primary"
                : "text-text-secondary hover:text-text-primary",
            )}
          >
            {isActive ? (
              <m.span
                layoutId="admin-entity-tab"
                transition={MOTION_SPRING.ui}
                className="absolute inset-0 rounded-[var(--radius-pill)] bg-primary"
              />
            ) : null}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
