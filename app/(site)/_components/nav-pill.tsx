"use client";

import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { TransitionLink } from "@/components/transition-link";
import { MOTION_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function NavPill() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-1">
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <TransitionLink
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "t-button relative inline-flex h-[44px] items-center rounded-[var(--radius-pill)] px-4 transition-colors duration-200",
              isActive
                ? "text-on-primary"
                : "text-text-secondary hover:bg-surface hover:text-text-primary",
            )}
          >
            {isActive ? (
              <m.span
                layoutId="site-nav-pill"
                transition={MOTION_SPRING.ui}
                className="absolute inset-0 rounded-[var(--radius-pill)] bg-primary"
              />
            ) : null}
            <span className="relative z-10">{item.label}</span>
          </TransitionLink>
        );
      })}
    </nav>
  );
}
