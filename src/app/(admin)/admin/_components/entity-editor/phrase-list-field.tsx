"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface StringListFieldProps {
  items: string[];
  onChange: (next: string[]) => void;
  error?: string;
  description: string;
  itemLabel: string;
  placeholder: string;
  addLabel: string;
  maxItems?: number;
  minItems?: number;
  maxLength?: number;
}

export function StringListField({
  items,
  onChange,
  error,
  description,
  itemLabel,
  placeholder,
  addLabel,
  maxItems = 6,
  minItems = 0,
  maxLength = 30,
}: StringListFieldProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <p className="t-body-sm text-text-secondary">{description}</p>
        <span className="t-caption shrink-0 text-text-secondary">
          {items.length} of {maxItems}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <Input
              aria-label={`${itemLabel} ${idx + 1}`}
              value={item}
              maxLength={maxLength}
              placeholder={placeholder}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
            />
            {items.length > minItems ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
              >
                Remove
              </Button>
            ) : null}
          </div>
        ))}
      </div>

      {items.length < maxItems ? (
        <Button
          type="button"
          variant="surface"
          size="sm"
          onClick={() => onChange([...items, ""])}
          className="self-start"
        >
          {addLabel}
        </Button>
      ) : null}

      {error ? (
        <p role="alert" className="t-body-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function PhraseListField({
  phrases,
  onChange,
  error,
}: {
  phrases: string[];
  onChange: (next: string[]) => void;
  error?: string;
}) {
  return (
    <StringListField
      items={phrases}
      onChange={onChange}
      error={error}
      description="Shown one after another under your name. Up to 6 phrases, 30 characters each."
      itemLabel="Typing phrase"
      placeholder="BUILDING WEB PLATFORMS"
      addLabel="Add phrase"
      maxItems={6}
      maxLength={30}
    />
  );
}
