"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createSocialLinkAction } from "@/actions/links/create-social-link.action";
import { updateSocialLinkAction } from "@/actions/links/update-social-link.action";
import { FieldError } from "@/components/feedback/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { SocialPlatformType } from "@/types/portfolio.types";

export type SocialLinkFormValues = {
  id?: string;
  platform: SocialPlatformType;
  label: string;
  url: string;
  isVisible: boolean;
};

export function SocialLinkForm({
  initialValues,
  onSaved,
}: {
  initialValues: SocialLinkFormValues;
  onSaved: () => void;
}) {
  const [values, setValues] = useState<SocialLinkFormValues>(initialValues);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const payload = {
      ...(values.id ? { id: values.id } : {}),
      platform: values.platform,
      label: values.label,
      url: values.url,
      isVisible: values.isVisible,
    };

    startTransition(async () => {
      const result = values.id
        ? await updateSocialLinkAction(payload)
        : await createSocialLinkAction(payload);
      if (!result.ok) {
        setError(result.error.message);
        setFieldErrors(result.error.fieldErrors ?? {});
        return;
      }
      toast.success(values.id ? "Link updated" : "Link added");
      onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="link-platform">Platform</Label>
        <select
          id="link-platform"
          value={values.platform}
          onChange={(e) =>
            setValues({ ...values, platform: e.target.value as SocialPlatformType })
          }
          className="flex h-11 w-full rounded-[4px] border border-border-control bg-surface px-3 text-base text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <option value="GITHUB">GitHub</option>
          <option value="LINKEDIN">LinkedIn</option>
          <option value="X">X</option>
          <option value="OTHER">Other</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="link-label">Label</Label>
        <Input
          id="link-label"
          value={values.label}
          onChange={(e) => setValues({ ...values, label: e.target.value })}
        />
        <FieldError message={fieldErrors.label} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="link-url">URL</Label>
        <Input
          id="link-url"
          type="url"
          value={values.url}
          onChange={(e) => setValues({ ...values, url: e.target.value })}
        />
        <FieldError message={fieldErrors.url} />
      </div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3">
        <Switch
          checked={values.isVisible}
          onCheckedChange={(checked) => setValues({ ...values, isVisible: checked })}
        />
        <span className="text-[14px] font-medium text-text-primary">
          {values.isVisible ? "Visible" : "Hidden"}
        </span>
      </label>
      <FieldError message={error} />
      <Button type="submit" variant="primary" size="md" disabled={pending}>
        {pending ? "Saving" : values.id ? "Save link" : "Add link"}
      </Button>
    </form>
  );
}
