"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Folder, House, Mail, User } from "lucide-react";
import { cn } from "@/lib/utils";

const MOBILE_ITEMS = [
  { href: "/", label: "Home", icon: House },
  { href: "/projects", label: "Projects", icon: Folder },
  { href: "/about", label: "About", icon: User },
  { href: "/contact", label: "Contact", icon: Mail },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border bg-surface-raised pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      {MOBILE_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : item.href === "/projects"
              ? pathname.startsWith("/projects")
              : pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative flex min-h-16 flex-col items-center justify-center gap-1 text-[13px] font-medium transition-colors duration-160",
              isActive
                ? "text-text-primary font-semibold"
                : "text-text-secondary hover:text-text-primary",
            )}
          >
            {isActive ? (
              <span
                aria-hidden="true"
                className="role-line absolute top-0 left-1/2 w-8 -translate-x-1/2"
              />
            ) : null}
            <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
