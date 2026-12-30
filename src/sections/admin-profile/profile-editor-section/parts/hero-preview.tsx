import { AvailabilityBadge } from "@/components/shared/profile/availability-badge";
import { Card } from "@/components/ui/card";
import type { AvailabilityStatusType } from "@/types/portfolio.types";

type HeroPreviewProps = {
  fullName: string;
  location: string;
  email: string;
  description: string;
  phrases: readonly string[];
  availability: AvailabilityStatusType;
  availabilityLabel: string;
};

export function HeroPreview({
  fullName,
  location,
  email,
  description,
  phrases,
  availability,
  availabilityLabel,
}: HeroPreviewProps) {
  return (
    <Card variant="tinted" className="gap-4 lg:sticky lg:top-8">
      <p className="text-[13px] font-semibold text-text-secondary">Hero preview</p>
      <div className="flex flex-col gap-3">
        <AvailabilityBadge status={availability} label={availabilityLabel} className="w-fit" />
        <h2 className="font-display text-[28px] leading-[1.08] font-bold tracking-[-0.02em] text-text-primary">
          {fullName || "Your name"}
        </h2>
        {phrases[0] ? (
          <p className="text-[13px] font-semibold tracking-[0.06em] text-text-secondary uppercase">
            {phrases[0]}
          </p>
        ) : null}
        <p className="text-[15px] text-text-secondary">
          {description || "Short description."}
        </p>
        <p className="text-[13px] text-text-secondary">
          {[location, email].filter(Boolean).join(" · ")}
        </p>
      </div>
    </Card>
  );
}
