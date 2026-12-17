"use client";

import * as React from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { MOTION_DURATION, MOTION_EASING } from "@/lib/motion";

export function OfflineBanner({
  onOfflineChange,
}: {
  onOfflineChange?: (offline: boolean) => void;
}) {
  const reduced = useReducedMotion();
  const [offline, setOffline] = React.useState(false);
  const [reconnecting, setReconnecting] = React.useState(false);

  React.useEffect(() => {
    function syncStatus() {
      const nextOffline = !navigator.onLine;
      setOffline(nextOffline);
      onOfflineChange?.(nextOffline);
    }

    function handleOffline() {
      setOffline(true);
      setReconnecting(false);
      onOfflineChange?.(true);
    }

    function handleOnline() {
      setOffline(false);
      onOfflineChange?.(false);
      setReconnecting(true);
      toast.success("Back online.");
      setTimeout(() => setReconnecting(false), 3000);
    }

    syncStatus();
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [onOfflineChange]);

  function handleRetry() {
    const isNowOnline = navigator.onLine;
    setOffline(!isNowOnline);
    onOfflineChange?.(!isNowOnline);
    if (isNowOnline) {
      toast.success("Back online.");
    }
  }

  return (
    <AnimatePresence>
      {offline || reconnecting ? (
        <m.div
          role="status"
          initial={reduced ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
          transition={{
            duration: MOTION_DURATION.base,
            ease: MOTION_EASING.outExpo,
          }}
          className="mb-6 flex flex-col items-start justify-between gap-3 rounded-[var(--radius-tile)] bg-surface p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-text-primary"
            >
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.75" />
              <path d="M3.5 12.5L12.5 3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
            <p className="t-body-sm text-text-primary">
              {reconnecting
                ? "Back online. Saving your changes..."
                : "You're offline. Your changes are kept here and will save when you reconnect."}
            </p>
          </div>

          {offline ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRetry}
              className="shrink-0"
            >
              Retry now
            </Button>
          ) : null}
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
