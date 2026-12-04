"use client";

import * as React from "react";
import { SocialPlatform } from "@prisma/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  deleteLink,
  restoreItem,
  upsertLink,
} from "@/app/(admin)/admin/actions";
import { DraftBadge } from "@/app/(admin)/_components/draft-badge";
import { DeleteDialog } from "@/app/(admin)/admin/_components/entity-editor/delete-dialog";
import { EditSheet } from "@/app/(admin)/admin/_components/entity-editor/edit-sheet";
import { EntityEditor } from "@/app/(admin)/admin/_components/entity-editor/entity-editor";
import { PublishToggle } from "@/app/(admin)/admin/_components/publish-toggle";
import { ReorderableList } from "@/app/(admin)/admin/_components/reorderable-list";

export interface AdminLinkItem {
  id: string;
  platform: SocialPlatform;
  url: string;
  handle: string;
  status: "DRAFT" | "PUBLISHED";
}

const PLATFORM_LABELS: Record<SocialPlatform, string> = {
  EMAIL: "Email",
  GITHUB: "GitHub",
  LINKEDIN: "LinkedIn",
  X: "X",
};

export function LinksTab({
  initialLinks,
  offline = false,
  renderRowExtras,
}: {
  initialLinks: AdminLinkItem[];
  offline?: boolean;
  renderRowExtras?: (link: AdminLinkItem) => React.ReactNode;
}) {
  const router = useRouter();
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [platform, setPlatform] = React.useState<SocialPlatform>("GITHUB");
  const [url, setUrl] = React.useState("");
  const [handle, setHandle] = React.useState("");
  const [visible, setVisible] = React.useState(true);
  const [dirty, setDirty] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {},
  );
  const [confirmDelete, setConfirmDelete] = React.useState(false);

  function openNew() {
    setEditingId(null);
    setPlatform("GITHUB");
    setUrl("");
    setHandle("");
    setVisible(true);
    setFieldErrors({});
    setDirty(false);
    setSheetOpen(true);
  }

  function openEdit(link: AdminLinkItem) {
    setEditingId(link.id);
    setPlatform(link.platform);
    setUrl(link.url);
    setHandle(link.handle);
    setVisible(link.status === "PUBLISHED");
    setFieldErrors({});
    setDirty(false);
    setSheetOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    setFieldErrors({});

    const res = await upsertLink({
      ...(editingId ? { id: editingId } : {}),
      platform,
      url,
      handle,
      visible,
    });
    setSaving(false);

    if (!res.ok) {
      if (res.fieldErrors) setFieldErrors(res.fieldErrors);
      toast.error(res.message);
      return;
    }

    setSheetOpen(false);
    toast.success("Saved.");
    router.refresh();
  }

  async function handleDelete() {
    if (!editingId) return;
    const deletedId = editingId;
    const res = await deleteLink({ id: deletedId });
    setConfirmDelete(false);
    setSheetOpen(false);

    if (!res.ok) {
      toast.error("Couldn't save. Check your connection and try again.");
      return;
    }

    toast("Link deleted.", {
      duration: 10000,
      action: {
        label: "Undo",
        onClick: async () => {
          await restoreItem({ entity: "link", id: deletedId });
          router.refresh();
        },
      },
    });
    router.refresh();
  }

  return (
    <div className="max-w-[560px]">
      <EntityEditor
        title="Social links"
        helper="Drag the handle to reorder, or focus it, press Space, and use the arrow keys."
        addLabel="Add link"
        onAdd={openNew}
        emptyTitle="No links yet."
        emptyBody="Add GitHub, LinkedIn, X, or email so visitors can reach you."
        isEmpty={initialLinks.length === 0}
      >
        <ReorderableList
          entity="link"
          items={initialLinks}
          getLabel={(l) => PLATFORM_LABELS[l.platform]}
          renderItem={(link, dragHandle) => (
            <div
              className={`flex min-h-[64px] flex-wrap items-center justify-between gap-3 rounded-[var(--radius-tile)] bg-surface px-4 py-3 ${
                link.status === "DRAFT" ? "opacity-70" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                {dragHandle}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="t-h4 text-text-primary">
                      {PLATFORM_LABELS[link.platform]}
                    </p>
                    {link.status === "DRAFT" ? <DraftBadge /> : null}
                  </div>
                  <p className="t-body-sm truncate text-text-secondary">
                    {link.handle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <PublishToggle
                  entity="link"
                  id={link.id}
                  published={link.status === "PUBLISHED"}
                  disabled={offline}
                />
                {renderRowExtras?.(link)}
                <Button
                  type="button"
                  variant="surface"
                  size="sm"
                  onClick={() => openEdit(link)}
                >
                  Edit
                </Button>
              </div>
            </div>
          )}
        />
      </EntityEditor>

      <EditSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title={editingId ? "Edit link" : "Add link"}
        dirty={dirty}
        saving={saving}
        offline={offline}
        onSave={handleSave}
        onDelete={editingId ? () => setConfirmDelete(true) : undefined}
        deleteLabel="Delete link"
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="link-platform">Platform</Label>
          <Select
            value={platform}
            onValueChange={(v) => {
              setPlatform(v as SocialPlatform);
              setDirty(true);
            }}
          >
            <SelectTrigger id="link-platform">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="EMAIL">Email</SelectItem>
              <SelectItem value="GITHUB">GitHub</SelectItem>
              <SelectItem value="LINKEDIN">LinkedIn</SelectItem>
              <SelectItem value="X">X</SelectItem>
            </SelectContent>
          </Select>
          {fieldErrors.platform ? (
            <p className="t-body-sm text-danger">{fieldErrors.platform}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="link-url">URL</Label>
          {platform === "EMAIL" ? (
            <p className="t-body-sm text-text-secondary">
              Use your address; the site adds mailto: for you.
            </p>
          ) : null}
          <Input
            id="link-url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setDirty(true);
            }}
          />
          {fieldErrors.url ? (
            <p className="t-body-sm text-danger">{fieldErrors.url}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="link-handle">Display handle</Label>
          <Input
            id="link-handle"
            value={handle}
            onChange={(e) => {
              setHandle(e.target.value);
              setDirty(true);
            }}
          />
          {fieldErrors.handle ? (
            <p className="t-body-sm text-danger">{fieldErrors.handle}</p>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="link-visible">Visible</Label>
          <Switch
            id="link-visible"
            checked={visible}
            onCheckedChange={(checked) => {
              setVisible(checked);
              setDirty(true);
            }}
          />
        </div>
      </EditSheet>

      <DeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Delete this link?"
        description="It will disappear from the Contact page, the footer, and the home page."
        confirmLabel="Delete link"
        onConfirm={handleDelete}
      />
    </div>
  );
}
