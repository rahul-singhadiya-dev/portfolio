"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createDeveloperRoleAction } from "@/actions/developer-roles/create-developer-role.action";
import { updateDeveloperRoleAction } from "@/actions/developer-roles/update-developer-role.action";
import { FieldError } from "@/components/feedback/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export type DeveloperRoleFormValues = {
  id?: string;
  name: string;
  slug: string;
  summary: string;
};

export function DeveloperRoleForm({
  initialValues,
  onSaved,
}: {
  initialValues: DeveloperRoleFormValues;
  onSaved: () => void;
}) {
  const [name, setName] = useState(initialValues.name);
  const [slug, setSlug] = useState(initialValues.slug);
  const [summary, setSummary] = useState(initialValues.summary);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const payload = {
      ...(initialValues.id ? { id: initialValues.id } : {}),
      name,
      slug,
      summary,
    };

    startTransition(async () => {
      const result = initialValues.id
        ? await updateDeveloperRoleAction(payload)
        : await createDeveloperRoleAction(payload);

      if (!result.ok) {
        setError(result.error.message);
        setFieldErrors(result.error.fieldErrors ?? {});
        return;
      }

      toast.success(initialValues.id ? "Role updated" : "Role added");
      onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="role-name">Name</Label>
        <Input
          id="role-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(fieldErrors.name)}
        />
        <FieldError message={fieldErrors.name} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="role-slug">Slug</Label>
        <Input
          id="role-slug"
          value={slug}
          placeholder="backend-engineer"
          onChange={(e) => setSlug(e.target.value)}
          aria-invalid={Boolean(fieldErrors.slug)}
        />
        <FieldError message={fieldErrors.slug} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="role-summary">Summary</Label>
        <Textarea
          id="role-summary"
          rows={3}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          aria-invalid={Boolean(fieldErrors.summary)}
        />
        <FieldError message={fieldErrors.summary} />
      </div>

      <FieldError message={error} />

      <Button type="submit" variant="primary" size="md" disabled={pending}>
        {pending ? "Saving" : initialValues.id ? "Save role" : "Add role"}
      </Button>
    </form>
  );
}
