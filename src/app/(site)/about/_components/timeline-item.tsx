import { Reveal } from "@/components/reveal";

export interface TimelineItemData {
  id: string;
  period: string;
  title: string;
  detail: string | null;
}

export function TimelineItem({
  item,
  index,
}: {
  item: TimelineItemData;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.06}>
      <li className="grid grid-cols-1 gap-2 rounded-[var(--radius-tile)] bg-surface p-5 sm:grid-cols-[160px_1fr] sm:items-baseline sm:gap-6">
        <span className="t-caption text-text-secondary">{item.period}</span>
        <div>
          <h3 className="t-h3 text-text-primary">{item.title}</h3>
          {item.detail ? (
            <p className="t-body-sm mt-1.5 max-w-[56ch] text-text-secondary">
              {item.detail}
            </p>
          ) : null}
        </div>
      </li>
    </Reveal>
  );
}
