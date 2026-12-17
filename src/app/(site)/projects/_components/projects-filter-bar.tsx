"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { m, useReducedMotion } from "motion/react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MOTION_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  buildProjectsFilterHref,
  type ProjectFilterCategory,
  type ProjectFilterRole,
} from "@/app/(site)/projects/_lib/search-params";

export function ProjectsFilterBar({
  categories,
  activeCategory,
  roles,
  activeRole,
}: {
  categories: Array<{ slug: string; label: string }>;
  activeCategory: ProjectFilterCategory;
  roles: string[];
  activeRole: ProjectFilterRole;
}) {
  const router = useRouter();
  const reduced = useReducedMotion();

  const categoryOptions = [
    { value: "ALL", label: "All" },
    ...categories.map((cat) => ({ value: cat.slug, label: cat.label })),
  ];

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      {roles.length > 0 ? (
        <div className="w-full sm:w-auto">
          <Select
            value={activeRole}
            onValueChange={(nextRole) => {
              router.push(
                buildProjectsFilterHref({
                  category: "ALL",
                  role: nextRole,
                }),
                { scroll: false },
              );
            }}
          >
            <SelectTrigger
              aria-label="Filter projects by role"
              className="t-button h-[40px] w-full min-w-[160px] rounded-[var(--radius-pill)] border-border-field/25 px-4 sm:w-auto"
            >
              <SelectValue placeholder="All roles" />
            </SelectTrigger>
            <SelectContent align="start">
              <SelectItem value="ALL">All roles</SelectItem>
              {roles.map((role) => (
                <SelectItem key={role} value={role}>
                  {role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : null}

      <nav aria-label="Filter projects by category">
        <ul className="flex flex-wrap items-center gap-2">
          {categoryOptions.map((option) => {
            const isActive = option.value === activeCategory;
            return (
              <li key={option.value}>
                <Link
                  href={buildProjectsFilterHref({
                    category: option.value,
                    role: activeRole,
                  })}
                  scroll={false}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "t-button relative inline-flex h-[40px] items-center rounded-[var(--radius-pill)] px-4 transition-colors duration-200 active:scale-[0.97]",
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
    </div>
  );
}
