import { Reveal } from "@/components/reveal";
import { ContactPrompt } from "@/app/(site)/about/_components/contact-prompt";
import type { TimelineItemData } from "@/app/(site)/about/_components/timeline-item";
import { TimelineList } from "@/app/(site)/about/_components/timeline-list";

export function AboutTimelineSection({
  items,
}: {
  items: TimelineItemData[];
}) {
  return (
    <section aria-label="Timeline and contact" className="mt-24">
      {items.length > 0 ? (
        <>
          <Reveal variant="line">
            <h2 className="t-h2 text-text-primary">Timeline</h2>
          </Reveal>
          <TimelineList items={items} />
        </>
      ) : null}

      <ContactPrompt />
    </section>
  );
}
