"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return <span className="inline-block size-11 shrink-0" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <Button
      type="button"
      variant="quiet"
      size="icon"
      aria-label={label}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-full"
    >
      {isDark ? (
        <Sun
          className="size-5 transition-transform duration-200 ease-[var(--ease-brand)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : (
        <Moon
          className="size-5 transition-transform duration-200 ease-[var(--ease-brand)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </Button>
  );
}
