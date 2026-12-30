"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteDeveloperRoleAction } from "@/actions/developer-roles/delete-developer-role.action";
import { reorderDeveloperRolesAction } from "@/actions/developer-roles/reorder-developer-roles.action";
import { deleteSkillAction } from "@/actions/skills/delete-skill.action";
import { EmptyState } from "@/components/feedback/empty-state";
import { ConfirmDeleteDialog } from "@/components/shared/admin/confirm-delete-dialog";
import { SortableList } from "@/components/shared/admin/sortable-list";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DeveloperRoleForm,
  type DeveloperRoleFormValues,
} from "@/sections/admin-skills/skills-editor-section/parts/developer-role-form";
import {
  SkillForm,
  type SkillFormValues,
} from "@/sections/admin-skills/skills-editor-section/parts/skill-form";

type AdminRoleItem = {
  id: string;
  name: string;
  slug: string;
  summary: string;
  _count: { projects: number; skills: number };
};

type AdminSkillItem = {
  id: string;
  name: string;
  iconKey: string | null;
  developerRoles: Array<{ id: string; name: string; slug: string }>;
};

export function SkillsEditorSection({
  initialRoles,
  initialSkills,
}: {
  initialRoles: readonly AdminRoleItem[];
  initialSkills: readonly AdminSkillItem[];
}) {
  const router = useRouter();
  const [optimisticRoles, setOptimisticRoles] = useState<AdminRoleItem[] | null>(null);
  const roles = optimisticRoles ?? initialRoles;
  const [editingSkill, setEditingSkill] = useState<SkillFormValues | null>(null);
  const [editingRole, setEditingRole] = useState<DeveloperRoleFormValues | null>(null);
  const [isPending, startTransition] = useTransition();

  function refreshAndClose() {
    setEditingSkill(null);
    setEditingRole(null);
    setOptimisticRoles(null);
    router.refresh();
  }

  function handleReorderRoles(nextRoles: AdminRoleItem[]) {
    setOptimisticRoles(nextRoles);
    startTransition(async () => {
      const result = await reorderDeveloperRolesAction({
        orderedIds: nextRoles.map((r) => r.id),
      });
      if (!result.ok) {
        setOptimisticRoles(null);
        toast.error(result.error.message);
        return;
      }
      toast.success("Role order saved");
      setOptimisticRoles(null);
      router.refresh();
    });
  }

  async function handleDeleteSkill(id: string) {
    const result = await deleteSkillAction(id);
    if (!result.ok) {
      toast.error(result.error.message);
      return;
    }
    toast.success("Skill deleted");
    router.refresh();
  }

  async function handleDeleteRole(id: string) {
    const result = await deleteDeveloperRoleAction(id);
    if (!result.ok) {
      toast.error(result.error.message);
      return;
    }
    setOptimisticRoles(null);
    toast.success("Role deleted");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading title="Skills and roles" as="h1" />

      <Tabs defaultValue="skills">
        <TabsList>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="roles">Developer roles</TabsTrigger>
        </TabsList>

        <TabsContent value="skills" className="flex flex-col gap-6">
          <div className="flex justify-end">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() =>
                setEditingSkill({ name: "", iconKey: "", developerRoleIds: [] })
              }
            >
              Add a skill
            </Button>
          </div>

          {initialSkills.length === 0 ? (
            <EmptyState message="No skills yet." />
          ) : (
            <ul className="flex flex-col border-t border-border">
              {initialSkills.map((skill) => (
                <li
                  key={skill.id}
                  className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="font-display text-base font-semibold text-text-primary">
                      {skill.name}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.developerRoles.map((r) => (
                        <Badge key={r.id} variant="outline" className="text-[12px]">
                          {r.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setEditingSkill({
                          id: skill.id,
                          name: skill.name,
                          iconKey: skill.iconKey ?? "",
                          developerRoleIds: skill.developerRoles.map((r) => r.id),
                        })
                      }
                    >
                      Edit
                    </Button>
                    <ConfirmDeleteDialog
                      itemName={skill.name}
                      onConfirm={() => handleDeleteSkill(skill.id)}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="roles" className="flex flex-col gap-6">
          <div className="flex justify-end">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setEditingRole({ name: "", slug: "", summary: "" })}
            >
              Add a role
            </Button>
          </div>

          {roles.length === 0 ? (
            <EmptyState message="No developer roles yet." />
          ) : (
            <SortableList
              items={roles}
              disabled={isPending}
              onReorder={handleReorderRoles}
              renderItem={(role, controls) => (
                <div className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="font-display text-base font-semibold text-text-primary">
                      {role.name}
                    </span>
                    <p className="text-[13px] text-text-secondary">{role.summary}</p>
                    <p className="text-[12px] text-text-secondary tabular-nums">
                      {`${role._count.projects} projects, ${role._count.skills} skills`}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {controls}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setEditingRole({
                          id: role.id,
                          name: role.name,
                          slug: role.slug,
                          summary: role.summary,
                        })
                      }
                    >
                      Edit
                    </Button>
                    <ConfirmDeleteDialog
                      itemName={role.name}
                      consequence="Linked projects and skills will stay; only this role link is removed."
                      onConfirm={() => handleDeleteRole(role.id)}
                    />
                  </div>
                </div>
              )}
            />
          )}
        </TabsContent>
      </Tabs>

      <Dialog
        open={Boolean(editingSkill)}
        onOpenChange={(open) => {
          if (!open) setEditingSkill(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{editingSkill?.id ? "Edit skill" : "Add skill"}</DialogTitle>
          <DialogDescription className="sr-only">
            Skill details and role links
          </DialogDescription>
          {editingSkill ? (
            <SkillForm
              initialValues={editingSkill}
              roles={roles.map((r) => ({ id: r.id, name: r.name }))}
              onSaved={refreshAndClose}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(editingRole)}
        onOpenChange={(open) => {
          if (!open) setEditingRole(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{editingRole?.id ? "Edit role" : "Add role"}</DialogTitle>
          <DialogDescription className="sr-only">
            Developer role details
          </DialogDescription>
          {editingRole ? (
            <DeveloperRoleForm initialValues={editingRole} onSaved={refreshAndClose} />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
