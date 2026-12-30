import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import type { MissingContentItem } from "@/lib/data/uncached/overview/missing-content";

export function MissingContentList({
  items,
}: {
  items: readonly MissingContentItem[];
}) {
  if (items.length === 0) {
    return <EmptyState message="Everything has content." />;
  }

  return (
    <ul className="flex flex-col border-t border-border">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={item.href}
            className="flex min-h-14 items-center justify-between gap-4 border-b border-border px-1 py-3 text-base font-medium text-text-primary transition-colors hover:bg-surface/60"
          >
            <span>{item.label}</span>
            <ArrowRight className="size-4 shrink-0 text-text-secondary" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
