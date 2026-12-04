"use client";

import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { TransitionLink } from "@/components/transition-link";
import { MOTION_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

function DockIcon({ name }: { name: "home" | "projects" | "about" | "contact" }) {
  switch (name) {
    case "home":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 10.5L12 4L20 10.5V19.5C20 20.05 19.55 20.5 19 20.5H5C4.45 20.5 4 20.05 4 19.5V10.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "projects":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="5"
            width="16"
            height="14"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path d="M4 10H20" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "about":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M5 19.5C5.8 16.5 8.5 15 12 15C15.5 15 18.2 16.5 19 19.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case "contact":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="5.5"
            width="17"
            height="13"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M4.5 7L12 12.5L19.5 7"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

const DOCK_ITEMS = [
  { href: "/", label: "Home", icon: "home" as const },
  { href: "/projects", label: "Projects", icon: "projects" as const },
  { href: "/about", label: "About", icon: "about" as const },
  { href: "/contact", label: "Contact", icon: "contact" as const },
];

export function MobileDock() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-[360px] sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid h-16 grid-cols-4 items-center rounded-[var(--radius-card)] bg-surface p-1.5">
        {DOCK_ITEMS.map((item) => {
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
                "relative flex h-full flex-col items-center justify-center gap-0.5 rounded-[var(--radius-card)] transition-colors active:scale-95",
                isActive ? "text-on-primary" : "text-text-secondary",
              )}
            >
              {isActive ? (
                <m.span
                  layoutId="mobile-dock-pill"
                  transition={MOTION_SPRING.ui}
                  className="absolute inset-0 rounded-[26px] bg-primary"
                />
              ) : null}
              <span className="relative z-10">
                <DockIcon name={item.icon} />
              </span>
              <span className="t-caption relative z-10 text-[11px] leading-none">
                {item.label}
              </span>
            </TransitionLink>
          );
        })}
      </div>
    </nav>
  );
}
