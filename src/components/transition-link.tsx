"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";

interface TransitionContextValue {
  startTransition: (href: string, origin?: { x: number; y: number }) => void;
}

export const PageTransitionContext =
  React.createContext<TransitionContextValue | null>(null);

export interface TransitionLinkProps
  extends LinkProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  children: React.ReactNode;
}

export function TransitionLink({
  href,
  onClick,
  children,
  target,
  ...props
}: TransitionLinkProps) {
  const ctx = React.useContext(PageTransitionContext);
  const hrefStr = typeof href === "string" ? href : href.pathname ?? "/";

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    const currentPathname =
      typeof window !== "undefined" ? window.location.pathname : "";

    if (
      !ctx ||
      target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      hrefStr.startsWith("http") ||
      hrefStr.startsWith("mailto:") ||
      hrefStr.startsWith("#") ||
      hrefStr === currentPathname
    ) {
      return;
    }

    event.preventDefault();
    ctx.startTransition(hrefStr, {
      x: event.clientX || window.innerWidth / 2,
      y: event.clientY || window.innerHeight / 2,
    });
  }

  return (
    <Link href={href} target={target} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
