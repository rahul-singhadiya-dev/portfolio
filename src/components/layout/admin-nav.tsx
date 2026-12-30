"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const ADMIN_LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/skills", label: "Skills and roles" },
  { href: "/admin/profile", label: "Profile and hero" },
  { href: "/admin/about", label: "About" },
  { href: "/admin/links", label: "Links and resume" },
  { href: "/admin/content", label: "Site content" },
] as const;

type AdminNavProps = {
  signOutSlot: React.ReactNode;
};

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Admin" className="flex flex-col gap-1">
      {ADMIN_LINKS.map((link) => {
        const isActive =
          link.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            onClick={onNavigate}
            className={cn(
              "relative flex min-h-11 items-center rounded-[8px] px-3 text-[14px] font-semibold transition-colors",
              isActive
                ? "bg-surface text-text-primary"
                : "text-text-secondary hover:bg-surface/60 hover:text-text-primary",
            )}
          >
            {isActive ? (
              <span
                aria-hidden="true"
                className="role-line absolute left-0 h-5 w-[3px]"
              />
            ) : null}
            <span>{link.label}</span>
          </Link>
        );
      })}
      <Link
        href="/"
        onClick={onNavigate}
        className="mt-2 flex min-h-11 items-center rounded-[8px] px-3 text-[14px] font-medium text-text-secondary transition-colors hover:bg-surface/60 hover:text-text-primary"
      >
        View site
      </Link>
    </nav>
  );
}

export function AdminNav({ signOutSlot }: AdminNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background px-4 lg:hidden">
        <Link
          href="/admin"
          className="inline-flex min-h-11 items-center gap-2 font-display text-[17px] font-bold text-text-primary"
        >
          <svg viewBox="0 0 64 64" className="size-7 text-text-primary" aria-hidden="true">
            <path
              d="M8 48V16H15A8 8 0 0 1 15 32H8H14L23.24 48H48A8 8 0 0 0 48 32H44A8 8 0 0 1 44 16H56"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Admin</span>
        </Link>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button type="button" variant="quiet" size="icon" aria-label="Open admin menu">
                <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Admin</DialogTitle>
              <DialogDescription className="sr-only">
                Admin navigation links
              </DialogDescription>
              <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
              <div className="border-t border-border pt-4">{signOutSlot}</div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[220px] lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-border lg:bg-background lg:p-5">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <Link
              href="/admin"
              className="inline-flex min-h-11 items-center gap-2 font-display text-[17px] font-bold text-text-primary"
            >
              <svg viewBox="0 0 64 64" className="size-7 text-text-primary" aria-hidden="true">
                <path
                  d="M8 48V16H15A8 8 0 0 1 15 32H8H14L23.24 48H48A8 8 0 0 0 48 32H44A8 8 0 0 1 44 16H56"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Admin</span>
            </Link>
            <ThemeToggle />
          </div>
          <NavLinks pathname={pathname} />
        </div>

        <div className="border-t border-border pt-4">{signOutSlot}</div>
      </aside>
    </>
  );
}
