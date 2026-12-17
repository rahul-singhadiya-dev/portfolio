"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function QuickAddField({
  placeholder,
  buttonLabel,
  onAdd,
  disabled = false,
  error,
}: {
  placeholder: string;
  buttonLabel: string;
  onAdd: (value: string) => Promise<boolean>;
  disabled?: boolean;
  error?: string;
}) {
  const [value, setValue] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value.trim() || submitting) return;
    setSubmitting(true);
    const ok = await onAdd(value.trim());
    if (ok) setValue("");
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          aria-label={placeholder}
          placeholder={placeholder}
          value={value}
          disabled={disabled || submitting}
          onChange={(e) => setValue(e.target.value)}
          className="sm:w-[360px]"
        />
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={disabled || submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? "Adding..." : buttonLabel}
        </Button>
      </div>
      {error ? (
        <p role="alert" className="t-body-sm text-danger">
          {error}
        </p>
      ) : null}
    </form>
  );
}
