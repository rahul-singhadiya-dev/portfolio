"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  deleteSkill,
  restoreItem,
  upsertSkill,
} from "@/app/(admin)/admin/actions";
import { DraftBadge } from "@/app/(admin)/_components/draft-badge";
import { EntityEditor } from "@/app/(admin)/admin/_components/entity-editor/entity-editor";
import { QuickAddField } from "@/app/(admin)/admin/_components/entity-editor/quick-add-field";
import { PublishToggle } from "@/app/(admin)/admin/_components/publish-toggle";
import { ReorderableList } from "@/app/(admin)/admin/_components/reorderable-list";

export interface AdminSkillItem {
  id: string;
  name: string;
  status: "DRAFT" | "PUBLISHED";
}

export function SkillsTab({
  initialSkills,
  offline = false,
  renderRowExtras,
}: {
  initialSkills: AdminSkillItem[];
  offline?: boolean;
  renderRowExtras?: (skill: AdminSkillItem) => React.ReactNode;
}) {
  const router = useRouter();
  const [error, setError] = React.useState<string | undefined>();

  async function handleAdd(name: string): Promise<boolean> {
    setError(undefined);
    const res = await upsertSkill({ name });
    if (!res.ok) {
      setError(res.fieldErrors?.name ?? res.message);
      return false;
    }
    toast.success("Saved.");
    router.refresh();
    return true;
  }

  async function handleDelete(id: string) {
    const res = await deleteSkill({ id });
    if (!res.ok) {
      toast.error("Couldn't save. Check your connection and try again.");
      return;
    }
    toast("Skill deleted.", {
      duration: 10000,
      action: {
        label: "Undo",
        onClick: async () => {
          await restoreItem({ entity: "skill", id });
          router.refresh();
        },
      },
    });
    router.refresh();
  }

  return (
    <div className="flex max-w-[560px] flex-col gap-6">
      <QuickAddField
        placeholder="Skill name"
        buttonLabel="Add skill"
        onAdd={handleAdd}
        disabled={offline}
        error={error}
      />

      <EntityEditor
        title="Skills"
        helper="Drag the handle to reorder, or focus it, press Space, and use the arrow keys."
        emptyTitle="No skills yet."
        emptyBody="Add the tools you want visitors to see."
        isEmpty={initialSkills.length === 0}
      >
        <ReorderableList
          entity="skill"
          items={initialSkills}
          getLabel={(s) => s.name}
          renderItem={(skill, dragHandle) => (
            <div
              className={`flex min-h-[64px] flex-wrap items-center justify-between gap-3 rounded-[var(--radius-tile)] bg-surface px-4 py-3 ${
                skill.status === "DRAFT" ? "opacity-70" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                {dragHandle}
                <span className="t-h4 truncate text-text-primary">
                  {skill.name}
                </span>
                {skill.status === "DRAFT" ? <DraftBadge /> : null}
              </div>

              <div className="flex items-center gap-3">
                <PublishToggle
                  entity="skill"
                  id={skill.id}
                  published={skill.status === "PUBLISHED"}
                  disabled={offline}
                />
                {renderRowExtras?.(skill)}
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  disabled={offline}
                  onClick={() => handleDelete(skill.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          )}
        />
      </EntityEditor>
    </div>
  );
}
