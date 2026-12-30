"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteProjectAction } from "@/actions/projects/delete-project.action";
import { reorderProjectsAction } from "@/actions/projects/reorder-projects.action";
import { EmptyState } from "@/components/feedback/empty-state";
import { SortableList } from "@/components/shared/admin/sortable-list";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { Button } from "@/components/ui/button";
import {
  ProjectRow,
  type AdminProjectRowItem,
} from "@/sections/admin-projects/admin-project-list-section/parts/project-row";

export function AdminProjectListSection({
  initialProjects,
}: {
  initialProjects: readonly AdminProjectRowItem[];
}) {
  const router = useRouter();
  const [optimisticProjects, setOptimisticProjects] = useState<AdminProjectRowItem[] | null>(null);
  const projects = optimisticProjects ?? initialProjects;
  const [isPending, startTransition] = useTransition();

  function handleReorder(nextItems: AdminProjectRowItem[]) {
    setOptimisticProjects(nextItems);
    startTransition(async () => {
      const result = await reorderProjectsAction({
        orderedIds: nextItems.map((item) => item.id),
      });
      if (!result.ok) {
        setOptimisticProjects(null);
        toast.error(result.error.message);
        return;
      }
      toast.success("Project order saved");
      setOptimisticProjects(null);
      router.refresh();
    });
  }

  async function handleDelete(id: string) {
    const result = await deleteProjectAction(id);
    if (!result.ok) {
      toast.error(result.error.message);
      return;
    }
    setOptimisticProjects(null);
    toast.success("Project deleted");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading
        title="Projects"
        intro="Order here is the order visitors see."
        as="h1"
        action={
          <Button asChild variant="primary" size="md">
            <Link href="/admin/projects/new">New project</Link>
          </Button>
        }
      />

      {projects.length === 0 ? (
        <EmptyState
          message="No projects yet."
          actionLabel="Add your first project"
          actionHref="/admin/projects/new"
        />
      ) : (
        <SortableList
          items={projects}
          disabled={isPending}
          onReorder={handleReorder}
          renderItem={(project, controls) => (
            <ProjectRow
              project={project}
              reorderControls={controls}
              onDelete={handleDelete}
            />
          )}
        />
      )}
    </div>
  );
}
