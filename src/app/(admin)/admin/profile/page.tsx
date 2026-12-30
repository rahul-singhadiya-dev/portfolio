import { Suspense } from "react";
import type { Metadata } from "next";
import { getAdminProfile } from "@/lib/data/uncached/profile/admin-profile";
import { ProfileEditorSection } from "@/sections/admin-profile/profile-editor-section/profile-editor-section";
import { ProfileEditorSectionSkeleton } from "@/sections/admin-profile/profile-editor-section/profile-editor-section-skeleton";

export const metadata: Metadata = { title: "Profile and hero" };

async function ProfileEditorContent() {
  const profile = await getAdminProfile();

  return (
    <ProfileEditorSection
      initialValues={{
        fullName: profile?.fullName ?? "",
        photoUrl: profile?.photoUrl ?? null,
        photoPublicId: profile?.photoPublicId ?? null,
        location: profile?.location ?? "",
        email: profile?.email ?? "",
        pronouns: profile?.pronouns ?? "",
        description: profile?.description ?? "",
        cyclingPhrasesText: (profile?.cyclingPhrases ?? []).join("\n"),
        availability: profile?.availability ?? "OPEN_TO_WORK",
        availabilityLabel: profile?.availabilityLabel ?? "Open to work",
      }}
    />
  );
}

export default function AdminProfilePage() {
  return (
    <Suspense fallback={<ProfileEditorSectionSkeleton />}>
      <ProfileEditorContent />
    </Suspense>
  );
}
