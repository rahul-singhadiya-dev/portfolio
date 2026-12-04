"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { UnsavedGuard } from "@/app/(admin)/admin/_components/entity-editor/unsaved-guard";

export function EditSheet({
  open,
  onOpenChange,
  title,
  description,
  dirty,
  saving,
  offline = false,
  onSave,
  onDelete,
  deleteLabel,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  dirty: boolean;
  saving: boolean;
  offline?: boolean;
  onSave: () => void;
  onDelete?: () => void;
  deleteLabel?: string;
  children: React.ReactNode;
}) {
  const [confirmDiscard, setConfirmDiscard] = React.useState(false);

  function requestClose() {
    if (dirty && !saving) {
      setConfirmDiscard(true);
      return;
    }
    onOpenChange(false);
  }

  return (
    <>
      <Sheet
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            requestClose();
            return;
          }
          onOpenChange(true);
        }}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{title}</SheetTitle>
            {description ? (
              <SheetDescription>{description}</SheetDescription>
            ) : null}
          </SheetHeader>

          <div className="flex flex-1 flex-col gap-5">{children}</div>

          <div className="mt-8 flex flex-col gap-3 border-t border-border-field/20 pt-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                variant="primary"
                size="md"
                disabled={saving || offline}
                onClick={onSave}
                className="w-full sm:flex-1"
              >
                {offline ? "Offline" : saving ? "Saving..." : "Save changes"}
              </Button>
              <Button
                type="button"
                variant="surface"
                size="md"
                disabled={saving}
                onClick={requestClose}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
            </div>

            {onDelete && deleteLabel ? (
              <Button
                type="button"
                variant="danger"
                size="sm"
                disabled={saving}
                onClick={onDelete}
                className="w-full sm:w-auto sm:self-start"
              >
                {deleteLabel}
              </Button>
            ) : null}
          </div>
        </SheetContent>
      </Sheet>

      <UnsavedGuard
        open={confirmDiscard}
        onOpenChange={setConfirmDiscard}
        onDiscard={() => {
          setConfirmDiscard(false);
          onOpenChange(false);
        }}
      />
    </>
  );
}
