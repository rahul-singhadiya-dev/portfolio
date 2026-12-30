"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateSiteContentAction } from "@/actions/content/update-site-content.action";
import { FieldError } from "@/components/feedback/field-error";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LIMITS } from "@/constants/limits";

export type EditableContentEntry = {
  key: string;
  defaultValue: string;
  value: string;
};

export function SiteContentForm({
  entries,
}: {
  entries: readonly EditableContentEntry[];
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(entries.map((entry) => [entry.key, entry.value])),
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const payload = {
      entries: entries.map((entry) => ({
        key: entry.key,
        value: values[entry.key] ?? "",
      })),
    };

    startTransition(async () => {
      const res = await updateSiteContentAction(payload);
      if (!res.ok) {
        setError(res.error.message);
        return;
      }
      toast.success("Site content saved");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      {entries.map((entry) => {
        const current = values[entry.key] ?? "";
        return (
          <div key={entry.key} className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor={`content-${entry.key}`}>{entry.key}</Label>
              <span className="text-[12px] text-text-secondary tabular-nums">
                {`${current.length} / ${LIMITS.siteContentValueMaxLength}`}
              </span>
            </div>
            <Textarea
              id={`content-${entry.key}`}
              rows={current.length > 90 ? 3 : 2}
              maxLength={LIMITS.siteContentValueMaxLength}
              value={current}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, [entry.key]: e.target.value }))
              }
            />
            <p className="text-[12px] text-text-secondary">
              {`Default: ${entry.defaultValue}`}
            </p>
          </div>
        );
      })}

      <FieldError message={error} />

      <Button type="submit" variant="primary" size="md" disabled={pending} className="w-fit">
        {pending ? "Saving" : "Save content"}
      </Button>
    </form>
  );
}
