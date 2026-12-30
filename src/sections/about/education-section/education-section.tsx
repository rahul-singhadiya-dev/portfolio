import { SectionHeading } from "@/components/shared/content/section-heading";
import { EducationItem } from "@/sections/about/education-section/parts/education-item";
import type { PublicEducation } from "@/types/portfolio.types";

type EducationSectionProps = {
  heading: string;
  entries: readonly PublicEducation[];
};

export function EducationSection({ heading, entries }: EducationSectionProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="education-heading"
      className="bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="education-heading" title={heading} />
        <ul className="flex flex-col gap-8">
          {entries.map((entry) => (
            <EducationItem key={entry.id} entry={entry} />
          ))}
        </ul>
      </div>
    </section>
  );
}
