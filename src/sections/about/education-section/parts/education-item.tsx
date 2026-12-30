import type { PublicEducation } from "@/types/portfolio.types";

type EducationItemProps = {
  entry: PublicEducation;
};

export function EducationItem({ entry }: EducationItemProps) {
  const yearRange = entry.endYear
    ? `${entry.startYear}–${entry.endYear}`
    : `${entry.startYear}–present`;

  return (
    <li className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] sm:gap-6">
      <p className="text-[13px] font-medium text-text-secondary tabular-nums">
        {yearRange}
      </p>
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="font-display text-[18px] leading-[1.3] font-semibold text-text-primary sm:text-[20px]">
          {entry.qualification}
        </h3>
        <p className="text-base text-text-primary">{entry.institution}</p>
        {entry.description ? (
          <p className="max-w-[60ch] text-base text-text-secondary">
            {entry.description}
          </p>
        ) : null}
      </div>
    </li>
  );
}
