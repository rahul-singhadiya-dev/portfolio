"use client";

import * as React from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { ReorderableEntity } from "@/lib/schemas/admin";
import { reorderItems } from "@/app/(admin)/admin/actions";

interface SortableRowProps {
  id: string;
  label: string;
  children: (dragHandle: React.ReactNode) => React.ReactNode;
}

function SortableRow({ id, label, children }: SortableRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : undefined,
  };

  const dragHandle = (
    <button
      type="button"
      aria-label={`Reorder ${label}`}
      className="flex h-[44px] w-[44px] shrink-0 touch-none items-center justify-center rounded-[var(--radius-field)] text-text-secondary transition-colors hover:text-text-primary cursor-grab active:cursor-grabbing"
      {...attributes}
      {...listeners}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="5.5" cy="4" r="1.25" fill="currentColor" />
        <circle cx="10.5" cy="4" r="1.25" fill="currentColor" />
        <circle cx="5.5" cy="8" r="1.25" fill="currentColor" />
        <circle cx="10.5" cy="8" r="1.25" fill="currentColor" />
        <circle cx="5.5" cy="12" r="1.25" fill="currentColor" />
        <circle cx="10.5" cy="12" r="1.25" fill="currentColor" />
      </svg>
    </button>
  );

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={isDragging ? "scale-[1.02]" : undefined}
    >
      {children(dragHandle)}
    </div>
  );
}

export function ReorderableList<T extends { id: string }>({
  entity,
  items,
  getLabel,
  renderItem,
}: {
  entity: ReorderableEntity;
  items: T[];
  getLabel: (item: T) => string;
  renderItem: (item: T, dragHandle: React.ReactNode) => React.ReactNode;
}) {
  const router = useRouter();
  const [ordered, setOrdered] = React.useState(items);
  const [prevItems, setPrevItems] = React.useState(items);
  const [announcement, setAnnouncement] = React.useState("");

  if (prevItems !== items) {
    setPrevItems(items);
    setOrdered(items);
  }

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = ordered.findIndex((item) => item.id === active.id);
    const newIndex = ordered.findIndex((item) => item.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const previous = ordered;
    const next = arrayMove(ordered, oldIndex, newIndex);
    setOrdered(next);

    const movedItem = next[newIndex];
    setAnnouncement(
      `Moved ${getLabel(movedItem)} to position ${newIndex + 1} of ${next.length}.`,
    );

    const res = await reorderItems({
      entity,
      ids: next.map((item) => item.id),
    });

    if (!res.ok) {
      setOrdered(previous);
      toast.error("Couldn't save the new order. Try again.");
      return;
    }

    router.refresh();
  }

  return (
    <>
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={ordered.map((i) => i.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-3">
            {ordered.map((item) => (
              <SortableRow key={item.id} id={item.id} label={getLabel(item)}>
                {(dragHandle) => renderItem(item, dragHandle)}
              </SortableRow>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </>
  );
}
