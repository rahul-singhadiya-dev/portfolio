"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import type { PublishableEntity } from "@/lib/schemas/admin";
import { setPublishState } from "@/app/(admin)/admin/actions";

export function PublishToggle({
  entity,
  id,
  published,
  disabled = false,
}: {
  entity: PublishableEntity;
  id: string;
  published: boolean;
  disabled?: boolean;
}) {
  const router = useRouter();
  const [checked, setChecked] = React.useState(published);
  const [prevPublished, setPrevPublished] = React.useState(published);
  const [pending, setPending] = React.useState(false);

  if (prevPublished !== published) {
    setPrevPublished(published);
    setChecked(published);
  }

  async function handleChange(nextPublished: boolean) {
    const previous = checked;
    setChecked(nextPublished);
    setPending(true);

    const res = await setPublishState({
      entity,
      id,
      published: nextPublished,
    });
    setPending(false);

    if (!res.ok) {
      setChecked(previous);
      toast.error("Couldn't update. Try again.");
      return;
    }

    if (!nextPublished) {
      toast("Moved to drafts.", {
        duration: 10000,
        action: {
          label: "Undo",
          onClick: async () => {
            setChecked(true);
            await setPublishState({ entity, id, published: true });
            router.refresh();
          },
        },
      });
    } else {
      toast.success("Published.");
    }

    router.refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <Switch
        aria-label={checked ? "Published" : "Draft"}
        checked={checked}
        disabled={disabled || pending}
        onCheckedChange={handleChange}
      />
      <span className="t-body-sm text-text-secondary">
        {checked ? "Published" : "Draft"}
      </span>
    </div>
  );
}
