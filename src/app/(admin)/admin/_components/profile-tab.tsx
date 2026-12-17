"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  retryRevalidation,
  saveProfile,
  saveResume,
} from "@/app/(admin)/admin/actions";
import { FieldAccordion } from "@/app/(admin)/admin/_components/entity-editor/field-accordion";
import {
  PhraseListField,
  StringListField,
} from "@/app/(admin)/admin/_components/entity-editor/phrase-list-field";
import {
  ImageUploader,
  type UploadedImageValue,
} from "@/app/(admin)/admin/_components/image-uploader";
import {
  ResumeUploader,
  type ResumeValue,
} from "@/app/(admin)/admin/_components/resume-uploader";

export interface AdminProfileData {
  name: string;
  role: string;
  description: string | null;
  location: string | null;
  pronouns: string | null;
  photoUrl: string | null;
  photoPublicId: string | null;
  photoAlt: string | null;
  typingPhrases: string[];
  availabilityEnabled: boolean;
  availabilityText: string | null;
  resumeUrl: string | null;
  resumePublicId: string | null;
  resumeFileName: string | null;
  resumeSizeBytes: number | null;
}

export function ProfileTab({
  initial,
  offline = false,
}: {
  initial: AdminProfileData | null;
  offline?: boolean;
}) {
  const router = useRouter();
  const [name, setName] = React.useState(initial?.name ?? "Rahul Singhadiya");
  const [roles, setRoles] = React.useState<string[]>(() => {
    const parsed = (initial?.role ?? "Full-Stack Developer")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    return parsed.length > 0 ? parsed : ["Full-Stack Developer"];
  });
  const [description, setDescription] = React.useState(
    initial?.description ?? "",
  );
  const [location, setLocation] = React.useState(initial?.location ?? "");
  const [pronouns, setPronouns] = React.useState(initial?.pronouns ?? "");
  const [typingPhrases, setTypingPhrases] = React.useState<string[]>(
    initial?.typingPhrases ?? [],
  );
  const [availabilityEnabled, setAvailabilityEnabled] = React.useState(
    initial?.availabilityEnabled ?? true,
  );
  const [availabilityText, setAvailabilityText] = React.useState(
    initial?.availabilityText ?? "Open to work",
  );
  const [photo, setPhoto] = React.useState<UploadedImageValue | null>(
    initial?.photoUrl && initial.photoPublicId
      ? {
          url: initial.photoUrl,
          publicId: initial.photoPublicId,
          alt: initial.photoAlt ?? "",
          width: 400,
          height: 400,
        }
      : null,
  );
  const [resume, setResume] = React.useState<ResumeValue>({
    publicId: initial?.resumePublicId ?? null,
    url: initial?.resumeUrl ?? null,
    fileName: initial?.resumeFileName ?? null,
    sizeBytes: initial?.resumeSizeBytes ?? null,
  });

  const [saving, setSaving] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {},
  );

  async function handleSave() {
    setSaving(true);
    setFieldErrors({});

    const res = await saveProfile({
      name,
      role: roles
        .map((item) => item.trim())
        .filter(Boolean)
        .join(", "),
      description: description || null,
      location: location || null,
      pronouns: pronouns || null,
      photoUrl: photo?.url ?? null,
      photoPublicId: photo?.publicId ?? null,
      photoAlt: photo?.alt ?? null,
      typingPhrases: typingPhrases.filter((p) => p.trim().length > 0),
      availabilityEnabled,
      availabilityText: availabilityText || "Open to work",
    });

    setSaving(false);

    if (!res.ok) {
      if (res.fieldErrors) setFieldErrors(res.fieldErrors);
      toast.error(
        res.code === "INTERNAL"
          ? "Couldn't save. Check your connection and try again."
          : res.message,
      );
      return;
    }

    setDirty(false);
    if (res.revalidationFailed) {
      toast.error("Saved, but the live site hasn't updated yet.", {
        action: {
          label: "Retry update",
          onClick: async () => {
            const retry = await retryRevalidation({ scope: "profile" });
            if (retry.ok) {
              toast.success("Saved, live in seconds.");
            } else {
              toast.error(retry.message);
            }
          },
        },
      });
    } else {
      toast.success("Saved, live in seconds.");
    }
    router.refresh();
  }

  async function handleSaveResume(next: ResumeValue): Promise<boolean> {
    const res = await saveResume(next);
    if (!res.ok) {
      toast.error("Couldn't save. Check your connection and try again.");
      return false;
    }
    setResume(next);
    toast.success("Saved.");
    router.refresh();
    return true;
  }

  const groups = [
    {
      id: "identity",
      title: "Identity",
      content: (
        <div className="flex flex-col gap-5">
          <div>
            <Label className="mb-2">Photo</Label>
            <p className="t-body-sm mb-3 text-text-secondary">
              Shown on your home page card and in search results.
            </p>
            <ImageUploader
              kind="avatar"
              variant="avatar"
              value={photo}
              onChange={(next) => {
                setPhoto(next);
                setDirty(true);
              }}
            />
            {fieldErrors.photoAlt ? (
              <p className="t-body-sm mt-1 text-danger">{fieldErrors.photoAlt}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-name">Name</Label>
            <Input
              id="profile-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setDirty(true);
              }}
            />
            {fieldErrors.name ? (
              <p className="t-body-sm text-danger">{fieldErrors.name}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label>Roles</Label>
            <StringListField
              items={roles}
              onChange={(next) => {
                setRoles(next);
                setDirty(true);
              }}
              error={fieldErrors.role}
              description="Shown as pills under your name. Add up to 6 roles."
              itemLabel="Role"
              placeholder="Full-Stack"
              addLabel="Add role"
              maxItems={6}
              minItems={1}
              maxLength={40}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-desc">Description</Label>
            <p className="t-body-sm text-text-secondary">
              One or two sentences. Shown on your home page card.
            </p>
            <Textarea
              id="profile-desc"
              maxLength={200}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setDirty(true);
              }}
            />
            {fieldErrors.description ? (
              <p className="t-body-sm text-danger">{fieldErrors.description}</p>
            ) : null}
          </div>
        </div>
      ),
    },
    {
      id: "details",
      title: "Details",
      content: (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-location">Location</Label>
            <Input
              id="profile-location"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setDirty(true);
              }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-pronouns">Pronouns</Label>
            <p className="t-body-sm text-text-secondary">For example: he/him</p>
            <Input
              id="profile-pronouns"
              value={pronouns}
              onChange={(e) => {
                setPronouns(e.target.value);
                setDirty(true);
              }}
            />
          </div>
        </div>
      ),
    },
    {
      id: "phrases",
      title: "Typing phrases",
      content: (
        <PhraseListField
          phrases={typingPhrases}
          onChange={(next) => {
            setTypingPhrases(next);
            setDirty(true);
          }}
          error={fieldErrors.typingPhrases}
        />
      ),
    },
    {
      id: "availability",
      title: "Availability",
      content: (
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="profile-availability">Show availability</Label>
            <Switch
              id="profile-availability"
              checked={availabilityEnabled}
              onCheckedChange={(checked) => {
                setAvailabilityEnabled(checked);
                setDirty(true);
              }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="profile-availability-text">Availability text</Label>
            <Input
              id="profile-availability-text"
              value={availabilityText}
              onChange={(e) => {
                setAvailabilityText(e.target.value);
                setDirty(true);
              }}
            />
          </div>
        </div>
      ),
    },
    {
      id: "resume",
      title: "Resume",
      content: (
        <ResumeUploader
          value={resume}
          onSaveResume={handleSaveResume}
          disabled={offline}
        />
      ),
    },
  ];

  return (
    <div className="max-w-[560px]">
      <FieldAccordion groups={groups} defaultValue="identity" />

      <div className="sticky bottom-4 mt-6 flex flex-col gap-3 rounded-[var(--radius-tile)] bg-background/95 py-3 backdrop-blur-xs sm:static sm:bg-transparent sm:py-0">
        {dirty ? (
          <p className="t-body-sm text-warning">You have unsaved changes.</p>
        ) : null}

        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={saving || offline}
          onClick={handleSave}
          className="w-full sm:w-auto"
        >
          {offline ? "Offline" : saving ? "Saving..." : "Save changes"}
        </Button>
      </div>
    </div>
  );
}
