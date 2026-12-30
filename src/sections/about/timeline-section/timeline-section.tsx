import { SectionHeading } from "@/components/shared/content/section-heading";
import { TimelineItem } from "@/sections/about/timeline-section/parts/timeline-item";
import type { PublicTimelineEntry } from "@/types/portfolio.types";

type TimelineSectionProps = {
  heading: string;
  intro: string;
  entries: readonly PublicTimelineEntry[];
};

export function TimelineSection({
  heading,
  intro,
  entries,
}: TimelineSectionProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="timeline-heading"
      className="bg-background py-16 sm:py-24"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="timeline-heading" title={heading} intro={intro} />
        <ol className="flex flex-col">
          {entries.map((entry, index) => (
            <TimelineItem
              key={entry.id}
              entry={entry}
              isFirst={index === 0}
              isLast={index === entries.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
