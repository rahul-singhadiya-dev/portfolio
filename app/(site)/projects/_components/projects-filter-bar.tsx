"use client";

import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { MOTION_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  buildProjectsFilterHref,
  type ProjectFilterCategory,
} from "@/app/(site)/projects/_lib/search-params";

export function ProjectsFilterBar({
  categories,
  activeCategory,
}: {
  categories: Array<{ slug: string; label: string }>;
  activeCategory: ProjectFilterCategory;
}) {
  const reduced = useReducedMotion();
  const options = [
    { value: "ALL", label: "All" },
    ...categories.map((cat) => ({ value: cat.slug, label: cat.label })),
  ];

  return (
    <nav aria-label="Filter projects by category" className="mb-6">
      <ul className="flex flex-wrap items-center gap-2">
        {options.map((option) => {
          const isActive = option.value === activeCategory;
          return (
            <li key={option.value}>
              <Link
                href={buildProjectsFilterHref(option.value)}
                scroll={false}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "t-button relative inline-flex h-[44px] items-center rounded-[var(--radius-pill)] px-4 transition-colors duration-200 active:scale-[0.97]",
                  isActive
                    ? "text-on-primary"
                    : "bg-surface text-text-secondary hover:text-text-primary",
                )}
              >
                {isActive ? (
                  <m.span
                    layoutId={reduced ? undefined : "projects-filter-pill"}
                    transition={MOTION_SPRING.ui}
                    className="absolute inset-0 rounded-[var(--radius-pill)] bg-primary"
                  />
                ) : null}
                <span className="relative z-10">{option.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
