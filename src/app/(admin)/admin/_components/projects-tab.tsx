"use client";

import * as React from "react";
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
import { Textarea } from "@/components/ui/textarea";
import {
  deleteProject,
  restoreItem,
  upsertProject,
} from "@/app/(admin)/admin/actions";
import { DeleteDialog } from "@/app/(admin)/admin/_components/entity-editor/delete-dialog";
import { EditSheet } from "@/app/(admin)/admin/_components/entity-editor/edit-sheet";
import { EntityEditor } from "@/app/(admin)/admin/_components/entity-editor/entity-editor";
import {
  ImageUploader,
  type UploadedImageValue,
} from "@/app/(admin)/admin/_components/image-uploader";
import { DraftBadge } from "@/app/(admin)/_components/draft-badge";
import { LinkProofControl } from "@/app/(admin)/admin/_components/link-proof-control";
import { ProjectFiltersSection } from "@/app/(admin)/admin/_components/project-filters-section";
import { PublishToggle } from "@/app/(admin)/admin/_components/publish-toggle";
import { ReorderableList } from "@/app/(admin)/admin/_components/reorderable-list";
import {
  DEFAULT_PROJECT_CATEGORIES,
  type ProjectCategoryItem,
} from "@/lib/project-categories";

export interface AdminProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  liveUrl: string | null;
  githubUrl: string | null;
  stack: string[];
  featured: boolean;
  status: "DRAFT" | "PUBLISHED";
  proofStatus?: "UNCHECKED" | "LIVE" | "OFFLINE";
  proofCheckedAt?: Date | string | null;
  images: Array<{
    id: string;
    url: string;
    publicId: string;
    alt: string;
    width: number;
    height: number;
    sortOrder: number;
  }>;
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function ProjectsTab({
  initialProjects,
  initialCategories = DEFAULT_PROJECT_CATEGORIES,
  offline = false,
  renderRowExtras,
}: {
  initialProjects: AdminProjectItem[];
  initialCategories?: ProjectCategoryItem[];
  offline?: boolean;
  renderRowExtras?: (project: AdminProjectItem) => React.ReactNode;
}) {
  const router = useRouter();
  const [projects, setProjects] = React.useState(initialProjects);
  const [prevProjects, setPrevProjects] = React.useState(initialProjects);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);

  const [title, setTitle] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [slugTouched, setSlugTouched] = React.useState(false);
  const [tagline, setTagline] = React.useState("");
  const [summary, setSummary] = React.useState("");
  const [category, setCategory] = React.useState<string>(
    initialCategories[0]?.slug ?? "FULL_STACK",
  );
  const [liveUrl, setLiveUrl] = React.useState("");
  const [githubUrl, setGithubUrl] = React.useState("");
  const [stackText, setStackText] = React.useState("");
  const [featured, setFeatured] = React.useState(false);
  const [images, setImages] = React.useState<Array<UploadedImageValue | null>>([
    null,
  ]);

  const [dirty, setDirty] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {},
  );
  const [confirmDelete, setConfirmDelete] = React.useState(false);

  if (prevProjects !== initialProjects) {
    setPrevProjects(initialProjects);
    setProjects(initialProjects);
  }

  function openNew() {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setSlugTouched(false);
    setTagline("");
    setSummary("");
    setCategory(initialCategories[0]?.slug ?? "FULL_STACK");
    setLiveUrl("");
    setGithubUrl("");
    setStackText("");
    setFeatured(false);
    setImages([null]);
    setFieldErrors({});
    setDirty(false);
    setSheetOpen(true);
  }

  function openEdit(project: AdminProjectItem) {
    setEditingId(project.id);
    setTitle(project.title);
    setSlug(project.slug);
    setSlugTouched(true);
    setTagline(project.tagline);
    setSummary(project.summary);
    setCategory(project.category);
    setLiveUrl(project.liveUrl ?? "");
    setGithubUrl(project.githubUrl ?? "");
    setStackText(project.stack.join(", "));
    setFeatured(project.featured);
    setImages(
      project.images.length > 0
        ? project.images.map((img) => ({
            url: img.url,
            publicId: img.publicId,
            alt: img.alt,
            width: img.width,
            height: img.height,
          }))
        : [null],
    );
    setFieldErrors({});
    setDirty(false);
    setSheetOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    setFieldErrors({});

    const validImages = images
      .filter((img): img is UploadedImageValue => img !== null)
      .slice(0, 3)
      .map((img, idx) => ({ ...img, sortOrder: idx }));

    const stack = stackText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const res = await upsertProject({
      ...(editingId ? { id: editingId } : {}),
      slug,
      title,
      tagline,
      summary,
      category,
      liveUrl: liveUrl || null,
      githubUrl: githubUrl || null,
      stack,
      featured,
      images: validImages,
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
    const res = await deleteProject({ id: deletedId });
    setConfirmDelete(false);
    setSheetOpen(false);

    if (!res.ok) {
      toast.error("Couldn't save. Check your connection and try again.");
      return;
    }

    toast("Project deleted.", {
      duration: 10000,
      action: {
        label: "Undo",
        onClick: async () => {
          await restoreItem({ entity: "project", id: deletedId });
          router.refresh();
        },
      },
    });
    router.refresh();
  }

  return (
    <div>
      <EntityEditor
        title="Projects"
        helper="Drag the handle to reorder, or focus it, press Space, and use the arrow keys."
        addLabel="Add project"
        onAdd={openNew}
        emptyTitle="No projects yet."
        emptyBody="Add your first project to show it on the site."
        isEmpty={projects.length === 0}
      >
        <ReorderableList
          entity="project"
          items={projects}
          getLabel={(p) => p.title}
          renderItem={(project, dragHandle) => (
            <div
              className={`flex min-h-[64px] flex-col justify-between gap-3 rounded-[var(--radius-tile)] bg-surface px-4 py-3 sm:flex-row sm:items-center ${
                project.status === "DRAFT" ? "opacity-70" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                {dragHandle}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="t-h4 truncate text-text-primary">
                      {project.title}
                    </p>
                    {project.status === "DRAFT" ? <DraftBadge /> : null}
                  </div>
                  <p className="t-body-sm truncate text-text-secondary">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <LinkProofControl
                  projectId={project.id}
                  liveUrl={project.liveUrl}
                  proofStatus={project.proofStatus}
                  proofCheckedAt={project.proofCheckedAt}
                  disabled={offline}
                />
                <PublishToggle
                  entity="project"
                  id={project.id}
                  published={project.status === "PUBLISHED"}
                  disabled={offline}
                />
                <a
                  href={`/admin/preview/${project.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-button text-text-secondary hover:text-text-primary"
                >
                  Preview
                </a>
                {renderRowExtras?.(project)}
                <Button
                  type="button"
                  variant="surface"
                  size="sm"
                  onClick={() => openEdit(project)}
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
        title={editingId ? "Edit project" : "Add project"}
        dirty={dirty}
        saving={saving}
        offline={offline}
        onSave={handleSave}
        onDelete={editingId ? () => setConfirmDelete(true) : undefined}
        deleteLabel="Delete project"
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="proj-title">Title</Label>
          <Input
            id="proj-title"
            value={title}
            onChange={(e) => {
              const nextTitle = e.target.value;
              setTitle(nextTitle);
              if (!slugTouched) setSlug(toSlug(nextTitle));
              setDirty(true);
            }}
          />
          {fieldErrors.title ? (
            <p className="t-body-sm text-danger">{fieldErrors.title}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="proj-slug">Slug</Label>
          <p className="t-body-sm text-text-secondary">
            Slug is the web address: userscope becomes /projects/userscope
          </p>
          <Input
            id="proj-slug"
            className="t-code"
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setSlugTouched(true);
              setDirty(true);
            }}
          />
          {fieldErrors.slug ? (
            <p className="t-body-sm text-danger">{fieldErrors.slug}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="proj-category">Category</Label>
          <Select
            value={category}
            onValueChange={(v) => {
              setCategory(v);
              setDirty(true);
            }}
          >
            <SelectTrigger id="proj-category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {initialCategories.map((cat) => (
                <SelectItem key={cat.slug} value={cat.slug}>
                  {cat.label}
                </SelectItem>
              ))}
              {!initialCategories.some((cat) => cat.slug === category) &&
              category ? (
                <SelectItem value={category}>{category}</SelectItem>
              ) : null}
            </SelectContent>
          </Select>
          {fieldErrors.category ? (
            <p className="t-body-sm text-danger">{fieldErrors.category}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="proj-tagline">Tagline</Label>
          <Input
            id="proj-tagline"
            value={tagline}
            onChange={(e) => {
              setTagline(e.target.value);
              setDirty(true);
            }}
          />
          {fieldErrors.tagline ? (
            <p className="t-body-sm text-danger">{fieldErrors.tagline}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="proj-summary">Summary</Label>
          <Textarea
            id="proj-summary"
            value={summary}
            onChange={(e) => {
              setSummary(e.target.value);
              setDirty(true);
            }}
          />
          {fieldErrors.summary ? (
            <p className="t-body-sm text-danger">{fieldErrors.summary}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="proj-live">Live URL</Label>
          <Input
            id="proj-live"
            placeholder="https://..."
            value={liveUrl}
            onChange={(e) => {
              setLiveUrl(e.target.value);
              setDirty(true);
            }}
          />
          {fieldErrors.liveUrl ? (
            <p className="t-body-sm text-danger">{fieldErrors.liveUrl}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="proj-github">GitHub URL</Label>
          <Input
            id="proj-github"
            placeholder="https://github.com/..."
            value={githubUrl}
            onChange={(e) => {
              setGithubUrl(e.target.value);
              setDirty(true);
            }}
          />
          {fieldErrors.githubUrl ? (
            <p className="t-body-sm text-danger">{fieldErrors.githubUrl}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="proj-stack">Stack (comma-separated)</Label>
          <Input
            id="proj-stack"
            placeholder="Next.js, TypeScript, Prisma"
            value={stackText}
            onChange={(e) => {
              setStackText(e.target.value);
              setDirty(true);
            }}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="proj-featured">Featured on Home</Label>
          <Switch
            id="proj-featured"
            checked={featured}
            onCheckedChange={(checked) => {
              setFeatured(checked);
              setDirty(true);
            }}
          />
        </div>

        <div className="flex flex-col gap-4">
          <Label>Images (up to 3)</Label>
          {images.map((img, idx) => (
            <ImageUploader
              key={idx}
              kind="project"
              variant="media"
              value={img}
              onChange={(next) => {
                const updated = [...images];
                updated[idx] = next;
                setImages(updated);
                setDirty(true);
              }}
            />
          ))}
          {images.length < 3 ? (
            <Button
              type="button"
              variant="surface"
              size="sm"
              onClick={() => setImages([...images, null])}
              className="self-start"
            >
              Add image slot
            </Button>
          ) : null}
        </div>
      </EditSheet>

      <DeleteDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={`Delete ${title || "project"}?`}
        description="This removes its page and images. You'll have 10 seconds to undo."
        confirmLabel="Delete project"
        onConfirm={handleDelete}
      />

      <ProjectFiltersSection
        initialCategories={initialCategories}
        offline={offline}
      />
    </div>
  );
}
