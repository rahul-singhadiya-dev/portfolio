"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { RSMonogram } from "@/components/rs-monogram";
import { PageTransitionContext } from "@/components/transition-link";
import { MOTION_DURATION, MOTION_EASING } from "@/lib/motion";

function PathnameWatcher({
  onPathChange,
}: {
  onPathChange: (pathname: string) => void;
}) {
  const pathname = usePathname();
  React.useEffect(() => {
    onPathChange(pathname);
  }, [pathname, onPathChange]);
  return null;
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const reduced = useReducedMotion();

  const [phase, setPhase] = React.useState<"idle" | "covering" | "revealing">(
    "idle",
  );
  const [origin, setOrigin] = React.useState({ x: 0, y: 0 });
  const [slowRoute, setSlowRoute] = React.useState(false);

  const slowTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingHrefRef = React.useRef<string | null>(null);

  const clearSlowTimer = React.useCallback(() => {
    if (slowTimerRef.current) {
      clearTimeout(slowTimerRef.current);
      slowTimerRef.current = null;
    }
    setSlowRoute(false);
  }, []);

  const handlePathChange = React.useCallback(() => {
    if (phase === "covering" && pendingHrefRef.current) {
      clearSlowTimer();
      pendingHrefRef.current = null;
      setPhase("revealing");
    }
  }, [phase, clearSlowTimer]);

  React.useEffect(() => {
    if (phase !== "revealing") return;
    const duration = reduced ? 120 : 640;
    const timer = setTimeout(() => setPhase("idle"), duration);
    return () => clearTimeout(timer);
  }, [phase, reduced]);

  const startTransition = React.useCallback(
    (href: string, clickOrigin?: { x: number; y: number }) => {
      if (reduced) {
        router.push(href);
        return;
      }

      setOrigin(
        clickOrigin ?? {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2,
        },
      );
      pendingHrefRef.current = href;
      setPhase("covering");

      clearSlowTimer();
      slowTimerRef.current = setTimeout(() => {
        setSlowRoute(true);
      }, 1500);

      setTimeout(() => {
        router.push(href);
      }, 280);
    },
    [reduced, router, clearSlowTimer],
  );

  return (
    <PageTransitionContext.Provider value={{ startTransition }}>
      <React.Suspense fallback={null}>
        <PathnameWatcher onPathChange={handlePathChange} />
      </React.Suspense>
      {children}

      <AnimatePresence>
        {phase !== "idle" && !reduced ? (
          <m.div
            aria-hidden="true"
            initial={{
              clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`,
            }}
            animate={
              phase === "covering"
                ? {
                    clipPath: `circle(150vmax at ${origin.x}px ${origin.y}px)`,
                  }
                : {
                    clipPath: "circle(0px at 44px 36px)",
                  }
            }
            exit={{ opacity: 0 }}
            transition={{
              duration:
                phase === "covering"
                  ? MOTION_DURATION.base
                  : MOTION_DURATION.slow,
              ease:
                phase === "covering"
                  ? MOTION_EASING.inOut
                  : MOTION_EASING.outExpo,
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary pointer-events-none"
          >
            {slowRoute ? (
              <m.div
                animate={{ scale: [1, 0.94, 1] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <RSMonogram size="md" />
              </m.div>
            ) : null}
          </m.div>
        ) : null}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  );
}
