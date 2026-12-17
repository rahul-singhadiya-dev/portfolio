"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { ProjectCategoryItem } from "@/lib/project-categories";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  deleteProjectCategory,
  upsertProjectCategory,
} from "@/app/(admin)/admin/actions";
import { DeleteDialog } from "@/app/(admin)/admin/_components/entity-editor/delete-dialog";
import { EditSheet } from "@/app/(admin)/admin/_components/entity-editor/edit-sheet";
import { EntityEditor } from "@/app/(admin)/admin/_components/entity-editor/entity-editor";
import { ReorderableList } from "@/app/(admin)/admin/_components/reorderable-list";

export function ProjectFiltersSection({
  initialCategories,
  offline = false,
}: {
  initialCategories: ProjectCategoryItem[];
  offline?: boolean;
}) {
  const router = useRouter();
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [label, setLabel] = React.useState("");
  const [dirty, setDirty] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {},
  );
  const [confirmDelete, setConfirmDelete] = React.useState(false);

  function openNew() {
    setEditingId(null);
    setLabel("");
    setFieldErrors({});
    setDirty(false);
    setSheetOpen(true);
  }

  function openEdit(category: ProjectCategoryItem) {
    setEditingId(category.id);
    setLabel(category.label);
    setFieldErrors({});
    setDirty(false);
    setSheetOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    setFieldErrors({});

    const res = await upsertProjectCategory({
      ...(editingId ? { id: editingId } : {}),
      label,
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
    const res = await deleteProjectCategory({ id: editingId });
    setConfirmDelete(false);

    if (!res.ok) {
      toast.error(res.message);
      return;
    }

    setSheetOpen(false);
    toast.success("Filter deleted.");
    router.refresh();
  }

  return (
    <div className="mt-12 max-w-[560px]">
      <EntityEditor
        title="Project filters"
        helper="Add, rename, reorder, or delete the category filters shown on /projects and in the project editor."
        addLabel="Add filter"
        onAdd={openNew}
        emptyTitle="No filters yet."
        emptyBody="Add a filter category such as Full-Stack, Frontend, or AI/ML."
        isEmpty={initialCategories.length === 0}
      >
        <ReorderableList
          entity="projectCategory"
          items={initialCategories}
          getLabel={(c) => c.label}
          renderItem={(category, dragHandle) => (
            <div className="flex min-h-[60px] flex-wrap items-center justify-between gap-3 rounded-[var(--radius-tile)] bg-surface px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                {dragHandle}
                <div className="min-w-0">
                  <p className="t-h4 truncate text-text-primary">
                    {category.label}
                  </p>
                  <p className="t-code truncate text-text-secondary">
                    {category.slug}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="surface"
                size="sm"
                onClick={() => openEdit(category)}
              >
                Edit
              </Button>
            </div>
          )}
        />
      </EntityEditor>

      <EditSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title={editingId ? "Edit filter" : "Add filter"}
        dirty={dirty}
        saving={saving}
        offline={offline}
        onSave={handleSave}
        onDelete={editingId ? () => setConfirmDelete(true) : undefined}
        deleteLabel="Delete filter"
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="filter-label">Filter label</Label>
          <Input
            id="filter-label"
            placeholder="e.g. AI / ML"
            value={label}
            onChange={(e) => {
              setLabel(e.target.value);
              setDirty(true);
            }}
          />
          {fieldErrors.label ? (
            <p className="t-body-sm text-danger">{fieldErrors.label}</p>
          ) : null}
        </div>
      </EditSheet>

      <DeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Delete this filter?"
        description="Projects using this filter must be moved to another category first."
        confirmLabel="Delete filter"
        onConfirm={handleDelete}
      />
    </div>
  );
}
