"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createEducationAction } from "@/actions/about/create-education.action";
import { updateEducationAction } from "@/actions/about/update-education.action";
import { FieldError } from "@/components/feedback/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export type EducationFormValues = {
  id?: string;
  institution: string;
  qualification: string;
  startYear: string;
  endYear: string;
  description: string;
};

export function EducationForm({
  initialValues,
  onSaved,
}: {
  initialValues: EducationFormValues;
  onSaved: () => void;
}) {
  const [values, setValues] = useState<EducationFormValues>(initialValues);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const payload = {
      ...(values.id ? { id: values.id } : {}),
      institution: values.institution,
      qualification: values.qualification,
      startYear: Number(values.startYear),
      endYear: values.endYear.trim() ? Number(values.endYear) : null,
      description: values.description || null,
    };

    startTransition(async () => {
      const result = values.id
        ? await updateEducationAction(payload)
        : await createEducationAction(payload);
      if (!result.ok) {
        setError(result.error.message);
        setFieldErrors(result.error.fieldErrors ?? {});
        return;
      }
      toast.success(values.id ? "Education updated" : "Education added");
      onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="edu-qualification">Qualification</Label>
        <Input
          id="edu-qualification"
          value={values.qualification}
          onChange={(e) => setValues({ ...values, qualification: e.target.value })}
          aria-invalid={Boolean(fieldErrors.qualification)}
        />
        <FieldError message={fieldErrors.qualification} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="edu-institution">Institution</Label>
        <Input
          id="edu-institution"
          value={values.institution}
          onChange={(e) => setValues({ ...values, institution: e.target.value })}
          aria-invalid={Boolean(fieldErrors.institution)}
        />
        <FieldError message={fieldErrors.institution} />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="edu-start">Start year</Label>
          <Input
            id="edu-start"
            type="number"
            value={values.startYear}
            onChange={(e) => setValues({ ...values, startYear: e.target.value })}
          />
          <FieldError message={fieldErrors.startYear} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="edu-end">End year (optional)</Label>
          <Input
            id="edu-end"
            type="number"
            value={values.endYear}
            onChange={(e) => setValues({ ...values, endYear: e.target.value })}
          />
          <FieldError message={fieldErrors.endYear} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="edu-description">Description (optional)</Label>
        <Textarea
          id="edu-description"
          rows={3}
          value={values.description}
          onChange={(e) => setValues({ ...values, description: e.target.value })}
        />
      </div>
      <FieldError message={error} />
      <Button type="submit" variant="primary" size="md" disabled={pending}>
        {pending ? "Saving" : values.id ? "Save education" : "Add education"}
      </Button>
    </form>
  );
}
