import type { Metadata } from "next";
import { RetryButton } from "@/components/feedback/retry-button";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <div
      className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 px-4 py-12 text-center"
      style={{
        minHeight: "70dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        padding: "48px 16px",
        textAlign: "center",
        fontFamily: "system-ui, -apple-system, Segoe UI, Arial, sans-serif",
      }}
    >
      <svg
        viewBox="0 0 64 64"
        width="48"
        height="48"
        className="size-12 text-text-primary"
        style={{ width: "48px", height: "48px", flexShrink: 0 }}
        aria-hidden="true"
      >
        <path
          d="M8 48V16H15A8 8 0 0 1 15 32H8H14L23.24 48H48A8 8 0 0 0 48 32H44A8 8 0 0 1 44 16H56"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div
        className="flex max-w-[40ch] flex-col gap-3"
        style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "40ch" }}
      >
        <h1
          className="font-display text-[31px] leading-[1.1] font-bold tracking-[-0.02em] text-text-primary sm:text-[42px]"
          style={{ margin: 0, fontSize: "32px", lineHeight: 1.1, fontWeight: 700 }}
        >
          You&apos;re offline.
        </h1>
        <p className="text-base text-text-secondary" style={{ margin: 0, fontSize: "16px", opacity: 0.75 }}>
          Reconnect, then retry.
        </p>
      </div>
      <RetryButton />
    </div>
  );
}
