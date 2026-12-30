"use client";

import Image from "next/image";
import Link from "next/link";
import { ConfirmDeleteDialog } from "@/components/shared/admin/confirm-delete-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type AdminProjectRowItem = {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  coverUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
  developerRoles: Array<{ id: string; name: string; slug: string }>;
};

type ProjectRowProps = {
  project: AdminProjectRowItem;
  reorderControls: React.ReactNode;
  onDelete: (id: string) => Promise<void>;
};

export function ProjectRow({
  project,
  reorderControls,
  onDelete,
}: ProjectRowProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-[8px] bg-surface">
          {project.coverUrl ? (
            <Image
              src={project.coverUrl}
              alt={`${project.title} cover`}
              fill
              sizes="64px"
              className="object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center font-display text-sm font-semibold text-text-secondary">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/admin/projects/${project.id}`}
              className="font-display text-base font-semibold text-text-primary hover:underline"
            >
              {project.title}
            </Link>
            <Badge variant={project.isPublished ? "neutral" : "outline"}>
              {project.isPublished ? "Published" : "Hidden"}
            </Badge>
            {project.isFeatured ? <Badge variant="outline">Featured</Badge> : null}
          </div>
          <p className="line-clamp-1 text-[13px] text-text-secondary">{project.tagline}</p>
          {project.developerRoles.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {project.developerRoles.map((role) => (
                <Badge key={role.id} variant="outline" className="text-[12px]">
                  {role.name}
                </Badge>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {reorderControls}
        <Button asChild variant="outline" size="sm">
          <Link href={`/admin/projects/${project.id}`}>Edit</Link>
        </Button>
        <ConfirmDeleteDialog
          itemName={project.title}
          onConfirm={() => onDelete(project.id)}
        />
      </div>
    </div>
  );
}
