"use client";

import { useState } from "react";
import Image from "next/image";
import { AvailabilityBadge } from "@/components/shared/profile/availability-badge";
import type { AvailabilityStatusType } from "@/types/portfolio.types";

type HeroPhotoProps = {
  photoUrl: string | null;
  fullName: string;
  availability: AvailabilityStatusType;
  availabilityLabel: string;
};

export function HeroPhoto({
  photoUrl,
  fullName,
  availability,
  availabilityLabel,
}: HeroPhotoProps) {
  const [shimmering, setShimmering] = useState(false);

  function triggerShimmer(): void {
    setShimmering(false);
    requestAnimationFrame(() => setShimmering(true));
  }

  return (
    <div className="relative inline-block w-fit">
      <button
        type="button"
        onClick={triggerShimmer}
        aria-label={`Portrait of ${fullName}`}
        data-shimmer={shimmering ? "true" : "false"}
        onAnimationEnd={() => setShimmering(false)}
        className="hero-photo-frame relative block size-32 cursor-pointer overflow-hidden rounded-full border border-border bg-surface transition-transform duration-300 ease-[var(--ease-brand)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:size-44"
      >
        {photoUrl ? (
          <Image
            src={photoUrl}
            alt={`Portrait of ${fullName}`}
            fill
            priority
            sizes="(max-width: 639px) 128px, 176px"
            className="object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="size-16 text-text-primary sm:size-20"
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
          </span>
        )}
        <span
          aria-hidden="true"
          className="hero-photo-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[140%] bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
      </button>

      <div className="absolute -right-2 bottom-1 sm:-right-3 sm:bottom-2">
        <AvailabilityBadge status={availability} label={availabilityLabel} />
      </div>
    </div>
  );
}
