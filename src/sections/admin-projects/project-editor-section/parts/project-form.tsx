"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createProjectAction } from "@/actions/projects/create-project.action";
import { updateProjectAction } from "@/actions/projects/update-project.action";
import { FieldError } from "@/components/feedback/field-error";
import { ImageUploader } from "@/components/shared/admin/image-uploader";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { PublicProjectSummary } from "@/types/portfolio.types";

export type ProjectOption = { id: string; name: string; slug?: string };

export type ProjectFormValues = {
  id?: string;
  title: string;
  slug: string;
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  challenges: string;
  repoUrl: string;
  demoUrl: string;
  coverUrl: string | null;
  coverPublicId: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
  developerRoleIds: string[];
  skillIds: string[];
  images: Array<{ url: string; publicId: string; altText: string; sortOrder: number }>;
};

type ProjectFormProps = {
  initialValues: ProjectFormValues;
  roles: readonly ProjectOption[];
  skills: readonly ProjectOption[];
  onPreviewChange: (preview: PublicProjectSummary) => void;
};

export function ProjectForm({
  initialValues,
  roles,
  skills,
  onPreviewChange,
}: ProjectFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<ProjectFormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function updateField<K extends keyof ProjectFormValues>(
    key: K,
    nextValue: ProjectFormValues[K],
  ) {
    const next = { ...values, [key]: nextValue };
    setValues(next);
    onPreviewChange({
      id: next.id ?? "preview",
      title: next.title || "Untitled project",
      slug: next.slug || "untitled",
      tagline: next.tagline || "Short project tagline.",
      summary: next.summary,
      repoUrl: next.repoUrl || null,
      demoUrl: next.demoUrl || null,
      coverUrl: next.coverUrl,
      isFeatured: next.isFeatured,
      sortOrder: next.sortOrder,
      completedOn: null,
      developerRoles: roles
        .filter((role) => next.developerRoleIds.includes(role.id))
        .map((role) => ({ id: role.id, name: role.name, slug: role.slug ?? role.id })),
      skills: skills
        .filter((skill) => next.skillIds.includes(skill.id))
        .map((skill) => ({ id: skill.id, name: skill.name, iconKey: null })),
    });
  }

  function toggleArrayId(key: "developerRoleIds" | "skillIds", id: string) {
    const current = values[key];
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    updateField(key, next);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const payload = {
      ...(values.id ? { id: values.id } : {}),
      title: values.title,
      slug: values.slug,
      tagline: values.tagline,
      summary: values.summary,
      problem: values.problem,
      solution: values.solution,
      challenges: values.challenges || null,
      repoUrl: values.repoUrl || null,
      demoUrl: values.demoUrl || null,
      coverUrl: values.coverUrl,
      coverPublicId: values.coverPublicId,
      isFeatured: values.isFeatured,
      isPublished: values.isPublished,
      sortOrder: values.sortOrder,
      developerRoleIds: values.developerRoleIds,
      skillIds: values.skillIds,
      images: values.images,
    };

    startTransition(async () => {
      const result = values.id
        ? await updateProjectAction(payload)
        : await createProjectAction(payload);

      if (!result.ok) {
        setFieldErrors(result.error.fieldErrors ?? {});
        setFormError(result.error.message || "Project wasn't saved. Your text is still here.");
        return;
      }

      toast.success(values.isPublished ? "Project published" : "Project saved");
      router.push("/admin/projects");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="project-title">Title</Label>
        <Input
          id="project-title"
          value={values.title}
          onChange={(e) => updateField("title", e.target.value)}
          aria-invalid={Boolean(fieldErrors.title)}
        />
        <FieldError message={fieldErrors.title} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="project-slug">Slug</Label>
        <Input
          id="project-slug"
          value={values.slug}
          placeholder="campus-notes-api"
          onChange={(e) => updateField("slug", e.target.value)}
          aria-invalid={Boolean(fieldErrors.slug)}
        />
        <FieldError message={fieldErrors.slug} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="project-tagline">Tagline</Label>
        <Input
          id="project-tagline"
          value={values.tagline}
          onChange={(e) => updateField("tagline", e.target.value)}
          aria-invalid={Boolean(fieldErrors.tagline)}
        />
        <FieldError message={fieldErrors.tagline} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="project-summary">Summary</Label>
        <Textarea
          id="project-summary"
          rows={3}
          value={values.summary}
          onChange={(e) => updateField("summary", e.target.value)}
          aria-invalid={Boolean(fieldErrors.summary)}
        />
        <FieldError message={fieldErrors.summary} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="project-problem">The problem</Label>
        <Textarea
          id="project-problem"
          rows={4}
          value={values.problem}
          onChange={(e) => updateField("problem", e.target.value)}
          aria-invalid={Boolean(fieldErrors.problem)}
        />
        <FieldError message={fieldErrors.problem} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="project-solution">What I built</Label>
        <Textarea
          id="project-solution"
          rows={4}
          value={values.solution}
          onChange={(e) => updateField("solution", e.target.value)}
          aria-invalid={Boolean(fieldErrors.solution)}
        />
        <FieldError message={fieldErrors.solution} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="project-challenges">What was hard (optional)</Label>
        <Textarea
          id="project-challenges"
          rows={3}
          value={values.challenges}
          onChange={(e) => updateField("challenges", e.target.value)}
          aria-invalid={Boolean(fieldErrors.challenges)}
        />
        <FieldError message={fieldErrors.challenges} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="project-repo">Repository URL (optional)</Label>
          <Input
            id="project-repo"
            type="url"
            value={values.repoUrl}
            onChange={(e) => updateField("repoUrl", e.target.value)}
            aria-invalid={Boolean(fieldErrors.repoUrl)}
          />
          <FieldError message={fieldErrors.repoUrl} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="project-demo">Live demo URL (optional)</Label>
          <Input
            id="project-demo"
            type="url"
            value={values.demoUrl}
            onChange={(e) => updateField("demoUrl", e.target.value)}
            aria-invalid={Boolean(fieldErrors.demoUrl)}
          />
          <FieldError message={fieldErrors.demoUrl} />
        </div>
      </div>

      <ImageUploader
        id="project-cover-upload"
        label="Cover image (optional)"
        purpose="project-cover"
        onUploaded={(asset) => {
          const next = {
            ...values,
            coverUrl: asset.url,
            coverPublicId: asset.publicId,
          };
          setValues(next);
          onPreviewChange({
            id: next.id ?? "preview",
            title: next.title || "Untitled project",
            slug: next.slug || "untitled",
            tagline: next.tagline || "Short project tagline.",
            summary: next.summary,
            repoUrl: next.repoUrl || null,
            demoUrl: next.demoUrl || null,
            coverUrl: next.coverUrl,
            isFeatured: next.isFeatured,
            sortOrder: next.sortOrder,
            completedOn: null,
            developerRoles: roles
              .filter((role) => next.developerRoleIds.includes(role.id))
              .map((role) => ({ id: role.id, name: role.name, slug: role.slug ?? role.id })),
            skills: skills
              .filter((skill) => next.skillIds.includes(skill.id))
              .map((skill) => ({ id: skill.id, name: skill.name, iconKey: null })),
          });
        }}
      />

      {roles.length > 0 ? (
        <fieldset className="flex flex-col gap-3">
          <legend className="text-[13px] font-semibold text-text-primary">
            Developer roles
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {roles.map((role) => (
              <label
                key={role.id}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[4px] border border-border px-3"
              >
                <Checkbox
                  checked={values.developerRoleIds.includes(role.id)}
                  onCheckedChange={() => toggleArrayId("developerRoleIds", role.id)}
                />
                <span className="text-[14px] text-text-primary">{role.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      {skills.length > 0 ? (
        <fieldset className="flex flex-col gap-3">
          <legend className="text-[13px] font-semibold text-text-primary">
            Skills
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {skills.map((skill) => (
              <label
                key={skill.id}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[4px] border border-border px-3"
              >
                <Checkbox
                  checked={values.skillIds.includes(skill.id)}
                  onCheckedChange={() => toggleArrayId("skillIds", skill.id)}
                />
                <span className="text-[14px] text-text-primary">{skill.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div className="flex flex-wrap items-center gap-6 border-t border-border pt-4">
        <label className="flex min-h-11 cursor-pointer items-center gap-3">
          <Switch
            checked={values.isPublished}
            onCheckedChange={(checked) => updateField("isPublished", checked)}
          />
          <span className="text-[14px] font-medium text-text-primary">
            {values.isPublished ? "Published" : "Hidden"}
          </span>
        </label>

        <label className="flex min-h-11 cursor-pointer items-center gap-3">
          <Switch
            checked={values.isFeatured}
            onCheckedChange={(checked) => updateField("isFeatured", checked)}
          />
          <span className="text-[14px] font-medium text-text-primary">Featured</span>
        </label>
      </div>

      <FieldError message={formError} />

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" size="md" disabled={pending}>
          {pending ? "Saving" : values.id ? "Save project" : "Publish project"}
        </Button>
      </div>
    </form>
  );
}
