"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { HeroPreview } from "@/sections/admin-profile/profile-editor-section/parts/hero-preview";
import {
  ProfileForm,
  type ProfileFormValues,
} from "@/sections/admin-profile/profile-editor-section/parts/profile-form";

export function ProfileEditorSection({
  initialValues,
}: {
  initialValues: ProfileFormValues;
}) {
  const [preview, setPreview] = useState<ProfileFormValues>(initialValues);
  const phrases = preview.cyclingPhrasesText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading title="Profile and hero" as="h1" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
        <ProfileForm initialValues={initialValues} onChange={setPreview} />
        <HeroPreview
          fullName={preview.fullName}
          location={preview.location}
          email={preview.email}
          description={preview.description}
          phrases={phrases}
          availability={preview.availability}
          availabilityLabel={preview.availabilityLabel}
        />
      </div>
    </div>
  );
}
