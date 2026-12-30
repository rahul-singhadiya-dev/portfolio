"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateProfileAction } from "@/actions/profile/update-profile.action";
import { FieldError } from "@/components/feedback/field-error";
import { ImageUploader } from "@/components/shared/admin/image-uploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { AvailabilityStatusType } from "@/types/portfolio.types";

export type ProfileFormValues = {
  fullName: string;
  photoUrl: string | null;
  photoPublicId: string | null;
  location: string;
  email: string;
  pronouns: string;
  description: string;
  cyclingPhrasesText: string;
  availability: AvailabilityStatusType;
  availabilityLabel: string;
};

type ProfileFormProps = {
  initialValues: ProfileFormValues;
  onChange: (next: ProfileFormValues) => void;
};

export function ProfileForm({ initialValues, onChange }: ProfileFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<ProfileFormValues>(initialValues);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [pending, startTransition] = useTransition();

  function update<K extends keyof ProfileFormValues>(key: K, value: ProfileFormValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    onChange(next);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const cyclingPhrases = values.cyclingPhrasesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    startTransition(async () => {
      const result = await updateProfileAction({
        fullName: values.fullName,
        photoUrl: values.photoUrl,
        photoPublicId: values.photoPublicId,
        location: values.location,
        email: values.email,
        pronouns: values.pronouns || null,
        description: values.description,
        cyclingPhrases,
        availability: values.availability,
        availabilityLabel: values.availabilityLabel,
      });

      if (!result.ok) {
        setError(result.error.message);
        setFieldErrors(result.error.fieldErrors ?? {});
        return;
      }

      toast.success("Profile saved");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="profile-name">Full name</Label>
        <Input
          id="profile-name"
          value={values.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          aria-invalid={Boolean(fieldErrors.fullName)}
        />
        <FieldError message={fieldErrors.fullName} />
      </div>

      <ImageUploader
        id="profile-photo-upload"
        label="Portrait photo (optional)"
        purpose="profile-photo"
        onUploaded={(asset) => {
          const next = { ...values, photoUrl: asset.url, photoPublicId: asset.publicId };
          setValues(next);
          onChange(next);
          toast.success("Photo uploaded. Save profile to apply.");
        }}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="profile-location">Location</Label>
          <Input
            id="profile-location"
            value={values.location}
            onChange={(e) => update("location", e.target.value)}
            aria-invalid={Boolean(fieldErrors.location)}
          />
          <FieldError message={fieldErrors.location} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="profile-email">Email</Label>
          <Input
            id="profile-email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
          />
          <FieldError message={fieldErrors.email} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="profile-pronouns">Pronouns (optional)</Label>
        <Input
          id="profile-pronouns"
          value={values.pronouns}
          onChange={(e) => update("pronouns", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="profile-description">Description</Label>
        <Textarea
          id="profile-description"
          rows={3}
          value={values.description}
          onChange={(e) => update("description", e.target.value)}
          aria-invalid={Boolean(fieldErrors.description)}
        />
        <FieldError message={fieldErrors.description} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="profile-phrases">Cycling phrases (one per line)</Label>
        <Textarea
          id="profile-phrases"
          rows={4}
          value={values.cyclingPhrasesText}
          onChange={(e) => update("cyclingPhrasesText", e.target.value)}
        />
        <FieldError message={fieldErrors.cyclingPhrases} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="profile-availability">Availability status</Label>
          <select
            id="profile-availability"
            value={values.availability}
            onChange={(e) =>
              update("availability", e.target.value as AvailabilityStatusType)
            }
            className="flex h-11 w-full rounded-[4px] border border-border-control bg-surface px-3 text-base text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <option value="OPEN_TO_WORK">Open to work</option>
            <option value="INTERVIEWING">Interviewing</option>
            <option value="NOT_AVAILABLE">Not available</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="profile-availability-label">Availability label</Label>
          <Input
            id="profile-availability-label"
            value={values.availabilityLabel}
            onChange={(e) => update("availabilityLabel", e.target.value)}
            aria-invalid={Boolean(fieldErrors.availabilityLabel)}
          />
          <FieldError message={fieldErrors.availabilityLabel} />
        </div>
      </div>

      <FieldError message={error} />

      <Button type="submit" variant="primary" size="md" disabled={pending} className="w-fit">
        {pending ? "Saving" : "Save profile"}
      </Button>
    </form>
  );
}
