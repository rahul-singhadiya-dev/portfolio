"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  deleteTimelineItem,
  restoreItem,
  saveAbout,
  upsertTimelineItem,
} from "@/app/(admin)/admin/actions";
import { DeleteDialog } from "@/app/(admin)/admin/_components/entity-editor/delete-dialog";
import { EditSheet } from "@/app/(admin)/admin/_components/entity-editor/edit-sheet";
import { EntityEditor } from "@/app/(admin)/admin/_components/entity-editor/entity-editor";
import {
  ImageUploader,
  type UploadedImageValue,
} from "@/app/(admin)/admin/_components/image-uploader";

export interface AdminTimelineItem {
  id: string;
  period: string;
  title: string;
  detail: string | null;
}

export function AboutTab({
  initialAbout,
  initialTimeline,
  offline = false,
}: {
  initialAbout: {
    bio: string;
    photoUrl: string | null;
    photoPublicId: string | null;
    photoAlt: string | null;
  } | null;
  initialTimeline: AdminTimelineItem[];
  offline?: boolean;
}) {
  const router = useRouter();
  const [bio, setBio] = React.useState(initialAbout?.bio ?? "");
  const [photo, setPhoto] = React.useState<UploadedImageValue | null>(
    initialAbout?.photoUrl && initialAbout.photoPublicId
      ? {
          url: initialAbout.photoUrl,
          publicId: initialAbout.photoPublicId,
          alt: initialAbout.photoAlt ?? "",
          width: 440,
          height: 550,
        }
      : null,
  );
  const [savingAbout, setSavingAbout] = React.useState(false);

  const [timeline, setTimeline] = React.useState(initialTimeline);
  const [prevTimeline, setPrevTimeline] = React.useState(initialTimeline);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [period, setPeriod] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [detail, setDetail] = React.useState("");
  const [dirty, setDirty] = React.useState(false);
  const [savingItem, setSavingItem] = React.useState(false);
  const [confirmDelete, setConfirmDelete] = React.useState(false);

  if (prevTimeline !== initialTimeline) {
    setPrevTimeline(initialTimeline);
    setTimeline(initialTimeline);
  }

  async function handleSaveAbout() {
    setSavingAbout(true);
    const res = await saveAbout({
      bio,
      photoUrl: photo?.url ?? null,
      photoPublicId: photo?.publicId ?? null,
      photoAlt: photo?.alt ?? null,
    });
    setSavingAbout(false);

    if (!res.ok) {
      toast.error(res.message);
      return;
    }
    toast.success("Saved.");
    router.refresh();
  }

  function openNew() {
    setEditingId(null);
    setPeriod("");
    setTitle("");
    setDetail("");
    setDirty(false);
    setSheetOpen(true);
  }

  function openEdit(item: AdminTimelineItem) {
    setEditingId(item.id);
    setPeriod(item.period);
    setTitle(item.title);
    setDetail(item.detail ?? "");
    setDirty(false);
    setSheetOpen(true);
  }

  async function handleSaveTimeline() {
    setSavingItem(true);
    const res = await upsertTimelineItem({
      ...(editingId ? { id: editingId } : {}),
      period,
      title,
      detail: detail || null,
    });
    setSavingItem(false);

    if (!res.ok) {
      toast.error(res.message);
      return;
    }

    setSheetOpen(false);
    toast.success("Saved.");
    router.refresh();
  }

  async function handleDeleteTimeline() {
    if (!editingId) return;
    const deletedId = editingId;
    const res = await deleteTimelineItem({ id: deletedId });
    setConfirmDelete(false);
    setSheetOpen(false);

    if (!res.ok) {
      toast.error("Couldn't save. Check your connection and try again.");
      return;
    }

    toast("Timeline item deleted.", {
      duration: 10000,
      action: {
        label: "Undo",
        onClick: async () => {
          await restoreItem({ entity: "timeline", id: deletedId });
          router.refresh();
        },
      },
    });
    router.refresh();
  }

  return (
    <div className="flex max-w-[560px] flex-col gap-12">
      <section className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-surface p-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="about-bio">Bio</Label>
          <p className="t-body-sm text-text-secondary">
            Two short paragraphs work best. Separate them with a blank line.
          </p>
          <Textarea
            id="about-bio"
            rows={6}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        <div>
          <Label className="mb-2">Photo</Label>
          <ImageUploader
            kind="about"
            variant="media"
            value={photo}
            onChange={setPhoto}
          />
        </div>

        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={savingAbout || offline}
          onClick={handleSaveAbout}
          className="w-full sm:w-auto sm:self-start"
        >
          {offline ? "Offline" : savingAbout ? "Saving..." : "Save changes"}
        </Button>
      </section>

      <EntityEditor
        title="Timeline"
        addLabel="Add timeline item"
        onAdd={openNew}
        emptyTitle="No timeline items yet."
        emptyBody="Add your education and milestones to show them on the About page."
        isEmpty={timeline.length === 0}
      >
        {timeline.map((item) => (
          <div
            key={item.id}
            className="flex min-h-[64px] items-center justify-between gap-4 rounded-[var(--radius-tile)] bg-surface px-4 py-3"
          >
            <div className="min-w-0">
              <p className="t-caption text-text-secondary">{item.period}</p>
              <p className="t-h4 truncate text-text-primary">{item.title}</p>
            </div>
            <Button
              type="button"
              variant="surface"
              size="sm"
              onClick={() => openEdit(item)}
            >
              Edit
            </Button>
          </div>
        ))}
      </EntityEditor>

      <EditSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title={editingId ? "Edit timeline item" : "Add timeline item"}
        dirty={dirty}
        saving={savingItem}
        offline={offline}
        onSave={handleSaveTimeline}
        onDelete={editingId ? () => setConfirmDelete(true) : undefined}
        deleteLabel="Delete item"
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="tl-period">Period</Label>
          <p className="t-body-sm text-text-secondary">
            For example: 2023 to 2026
          </p>
          <Input
            id="tl-period"
            value={period}
            onChange={(e) => {
              setPeriod(e.target.value);
              setDirty(true);
            }}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="tl-title">Title</Label>
          <Input
            id="tl-title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setDirty(true);
            }}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="tl-detail">Detail</Label>
          <Textarea
            id="tl-detail"
            value={detail}
            onChange={(e) => {
              setDetail(e.target.value);
              setDirty(true);
            }}
          />
        </div>
      </EditSheet>

      <DeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={`Delete ${title || "this item"}?`}
        description="You'll have 10 seconds to undo."
        confirmLabel="Delete item"
        onConfirm={handleDeleteTimeline}
      />
    </div>
  );
}
