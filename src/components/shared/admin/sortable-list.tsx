"use client";

import * as React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

type SortableItem = {
  id: string;
};

type SortableListProps<T extends SortableItem> = {
  items: readonly T[];
  disabled?: boolean;
  onReorder: (nextItems: T[]) => void;
  renderItem: (item: T, controls: React.ReactNode) => React.ReactNode;
};

export function SortableList<T extends SortableItem>({
  items,
  disabled = false,
  onReorder,
  renderItem,
}: SortableListProps<T>) {
  function moveItem(index: number, direction: -1 | 1): void {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) {
      return;
    }
    const next = [...items];
    const [moved] = next.splice(index, 1);
    if (!moved) {
      return;
    }
    next.splice(targetIndex, 0, moved);
    onReorder(next);
  }

  return (
    <ol className="flex flex-col border-t border-border">
      {items.map((item, index) => {
        const controls = (
          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="quiet"
              size="icon"
              disabled={disabled || index === 0}
              aria-label="Move item up"
              onClick={() => moveItem(index, -1)}
            >
              <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="quiet"
              size="icon"
              disabled={disabled || index === items.length - 1}
              aria-label="Move item down"
              onClick={() => moveItem(index, 1)}
            >
              <ArrowDown className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
        );

        return <li key={item.id}>{renderItem(item, controls)}</li>;
      })}
    </ol>
  );
}
