"use client";

import * as React from "react";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";

export function EntityEditor({
  title,
  helper,
  addLabel,
  onAdd,
  emptyTitle,
  emptyBody,
  isEmpty,
  children,
}: {
  title: string;
  helper?: string;
  addLabel?: string;
  onAdd?: () => void;
  emptyTitle: string;
  emptyBody: string;
  isEmpty: boolean;
  children: React.ReactNode;
}) {
  return (
    <section aria-label={title} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="t-h3 text-text-primary">{title}</h2>
          {helper ? (
            <p className="t-body-sm mt-1 text-text-secondary">{helper}</p>
          ) : null}
        </div>

        {addLabel && onAdd ? (
          <Button type="button" variant="primary" size="sm" onClick={onAdd}>
            {addLabel}
          </Button>
        ) : null}
      </div>

      {isEmpty ? (
        <EmptyState
          title={emptyTitle}
          body={emptyBody}
          actionLabel={addLabel}
          onAction={onAdd}
        />
      ) : (
        <div className="flex flex-col gap-3">{children}</div>
      )}
    </section>
  );
}
