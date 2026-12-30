"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createTimelineEntryAction } from "@/actions/about/create-timeline-entry.action";
import { updateTimelineEntryAction } from "@/actions/about/update-timeline-entry.action";
import { FieldError } from "@/components/feedback/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export type TimelineFormValues = {
  id?: string;
  title: string;
  description: string;
  happenedOn: string;
  linkUrl: string;
  projectId: string;
};

export function TimelineEntryForm({
  initialValues,
  projects,
  onSaved,
}: {
  initialValues: TimelineFormValues;
  projects: readonly { id: string; title: string }[];
  onSaved: () => void;
}) {
  const [values, setValues] = useState<TimelineFormValues>(initialValues);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const payload = {
      ...(values.id ? { id: values.id } : {}),
      title: values.title,
      description: values.description,
      happenedOn: values.happenedOn,
      linkUrl: values.linkUrl || null,
      projectId: values.projectId || null,
    };

    startTransition(async () => {
      const result = values.id
        ? await updateTimelineEntryAction(payload)
        : await createTimelineEntryAction(payload);
      if (!result.ok) {
        setError(result.error.message);
        setFieldErrors(result.error.fieldErrors ?? {});
        return;
      }
      toast.success(values.id ? "Milestone updated" : "Milestone added");
      onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="tl-title">Title</Label>
        <Input
          id="tl-title"
          value={values.title}
          onChange={(e) => setValues({ ...values, title: e.target.value })}
        />
        <FieldError message={fieldErrors.title} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="tl-date">Date</Label>
        <Input
          id="tl-date"
          type="date"
          value={values.happenedOn}
          onChange={(e) => setValues({ ...values, happenedOn: e.target.value })}
        />
        <FieldError message={fieldErrors.happenedOn} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="tl-desc">Description</Label>
        <Textarea
          id="tl-desc"
          rows={3}
          value={values.description}
          onChange={(e) => setValues({ ...values, description: e.target.value })}
        />
        <FieldError message={fieldErrors.description} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="tl-project">Linked project (optional)</Label>
        <select
          id="tl-project"
          value={values.projectId}
          onChange={(e) => setValues({ ...values, projectId: e.target.value })}
          className="flex h-11 w-full rounded-[4px] border border-border-control bg-surface px-3 text-base text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <option value="">None</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="tl-url">External link (optional)</Label>
        <Input
          id="tl-url"
          type="url"
          value={values.linkUrl}
          onChange={(e) => setValues({ ...values, linkUrl: e.target.value })}
        />
        <FieldError message={fieldErrors.linkUrl} />
      </div>
      <FieldError message={error} />
      <Button type="submit" variant="primary" size="md" disabled={pending}>
        {pending ? "Saving" : values.id ? "Save milestone" : "Add milestone"}
      </Button>
    </form>
  );
}
