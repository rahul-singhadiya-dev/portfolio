"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createSkillAction } from "@/actions/skills/create-skill.action";
import { updateSkillAction } from "@/actions/skills/update-skill.action";
import { FieldError } from "@/components/feedback/field-error";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type RoleOption = { id: string; name: string };
export type SkillFormValues = {
  id?: string;
  name: string;
  iconKey: string;
  developerRoleIds: string[];
};

export function SkillForm({
  initialValues,
  roles,
  onSaved,
}: {
  initialValues: SkillFormValues;
  roles: readonly RoleOption[];
  onSaved: () => void;
}) {
  const [name, setName] = useState(initialValues.name);
  const [iconKey, setIconKey] = useState(initialValues.iconKey);
  const [roleIds, setRoleIds] = useState<string[]>(initialValues.developerRoleIds);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [pending, startTransition] = useTransition();

  function toggleRole(id: string) {
    setRoleIds((curr) =>
      curr.includes(id) ? curr.filter((r) => r !== id) : [...curr, id],
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const payload = {
      ...(initialValues.id ? { id: initialValues.id } : {}),
      name,
      iconKey: iconKey || null,
      developerRoleIds: roleIds,
    };

    startTransition(async () => {
      const result = initialValues.id
        ? await updateSkillAction(payload)
        : await createSkillAction(payload);

      if (!result.ok) {
        setError(result.error.message);
        setFieldErrors(result.error.fieldErrors ?? {});
        return;
      }

      toast.success(initialValues.id ? "Skill updated" : "Skill added");
      onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="skill-name">Name</Label>
        <Input
          id="skill-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(fieldErrors.name)}
        />
        <FieldError message={fieldErrors.name} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="skill-icon">Icon key (optional)</Label>
        <Input
          id="skill-icon"
          value={iconKey}
          onChange={(e) => setIconKey(e.target.value)}
          aria-invalid={Boolean(fieldErrors.iconKey)}
        />
        <FieldError message={fieldErrors.iconKey} />
      </div>

      {roles.length > 0 ? (
        <fieldset className="flex flex-col gap-2">
          <legend className="text-[13px] font-semibold text-text-primary">
            Linked developer roles
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {roles.map((role) => (
              <label
                key={role.id}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[4px] border border-border px-3"
              >
                <Checkbox
                  checked={roleIds.includes(role.id)}
                  onCheckedChange={() => toggleRole(role.id)}
                />
                <span className="text-[14px] text-text-primary">{role.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <FieldError message={error} />

      <Button type="submit" variant="primary" size="md" disabled={pending}>
        {pending ? "Saving" : initialValues.id ? "Save skill" : "Add skill"}
      </Button>
    </form>
  );
}
