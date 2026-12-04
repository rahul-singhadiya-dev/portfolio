import {
  TimelineItem,
  type TimelineItemData,
} from "@/app/(site)/about/_components/timeline-item";

export function TimelineList({ items }: { items: TimelineItemData[] }) {
  return (
    <ul className="mt-6 flex flex-col gap-3">
      {items.map((item, index) => (
        <TimelineItem key={item.id} item={item} index={index} />
      ))}
    </ul>
  );
}
