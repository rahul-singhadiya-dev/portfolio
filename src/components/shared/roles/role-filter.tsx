"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { useSearchState } from "@/hooks/use-search-state";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  ALL_ROLES_SLUG,
  roleSelected,
  selectActiveRoleSlug,
} from "@/store/role-lens-slice";
import { cn } from "@/lib/utils";
import type { PublicDeveloperRole } from "@/types/portfolio.types";

type RoleFilterProps = {
  roles: readonly PublicDeveloperRole[];
  syncUrl?: boolean;
  layoutGroupId: string;
  animateEntrance?: boolean;
};

export function RoleFilter({
  roles,
  syncUrl = false,
  layoutGroupId,
  animateEntrance = false,
}: RoleFilterProps) {
  const dispatch = useAppDispatch();
  const activeSlug = useAppSelector(selectActiveRoleSlug);
  const allowedSlugs = roles.map((role) => role.slug);
  const { urlRole, setRoleParam } = useSearchState(allowedSlugs);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (syncUrl) {
      dispatch(roleSelected(urlRole));
    }
  }, [dispatch, syncUrl, urlRole]);

  const options = [
    { slug: ALL_ROLES_SLUG, name: "All" },
    ...roles.map((role) => ({ slug: role.slug, name: role.name })),
  ];

  function selectRole(slug: string): void {
    dispatch(roleSelected(slug));
    if (syncUrl) {
      setRoleParam(slug);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    const currentIndex = options.findIndex((opt) => opt.slug === activeSlug);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % options.length;
      const next = options[nextIndex];
      if (next) {
        selectRole(next.slug);
        buttonRefs.current[nextIndex]?.focus();
      }
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + options.length) % options.length;
      const prev = options[prevIndex];
      if (prev) {
        selectRole(prev.slug);
        buttonRefs.current[prevIndex]?.focus();
      }
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label="Developer role"
      onKeyDown={handleKeyDown}
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((option, index) => {
        const isSelected = activeSlug === option.slug;
        return (
          <motion.button
            key={option.slug}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => selectRole(option.slug)}
            initial={animateEntrance ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: animateEntrance ? 0.3 : 0.16,
              delay: animateEntrance ? Math.min(index * 0.06, 0.36) : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "relative inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border px-4 text-[13px] font-semibold transition-[transform,background-color,color,border-color] duration-160 ease-[var(--ease-brand)] hover:-translate-y-px hover:bg-surface active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              isSelected
                ? "border-primary text-text-primary"
                : "border-border-control text-text-secondary hover:text-text-primary",
            )}
          >
            <span>{option.name}</span>
            {isSelected ? (
              <motion.span
                layoutId={`role-line-${layoutGroupId}`}
                aria-hidden="true"
                className="role-line absolute inset-x-3 bottom-1"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              />
            ) : null}
          </motion.button>
        );
      })}
    </div>
  );
}
