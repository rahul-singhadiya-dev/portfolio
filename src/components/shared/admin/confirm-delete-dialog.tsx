"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type ConfirmDeleteDialogProps = {
  itemName: string;
  consequence?: string;
  triggerLabel?: string;
  onConfirm: () => Promise<void> | void;
};

export function ConfirmDeleteDialog({
  itemName,
  consequence = "This removes the item permanently and cannot be undone.",
  triggerLabel = "Delete",
  onConfirm,
}: ConfirmDeleteDialogProps) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleConfirm() {
    setPending(true);
    try {
      await onConfirm();
      setOpen(false);
    } finally {
      setPending(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label={`Delete ${itemName}`}
          className="text-danger hover:border-danger hover:text-danger"
        >
          {triggerLabel}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>{`Delete ${itemName}?`}</AlertDialogTitle>
        <AlertDialogDescription>{consequence}</AlertDialogDescription>
        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <AlertDialogCancel asChild>
            <Button type="button" variant="outline" size="md" disabled={pending}>
              Cancel
            </Button>
          </AlertDialogCancel>
          <Button
            type="button"
            variant="primary"
            size="md"
            disabled={pending}
            onClick={handleConfirm}
            className="bg-danger text-white hover:bg-danger/90"
          >
            {pending ? "Deleting" : "Delete"}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
