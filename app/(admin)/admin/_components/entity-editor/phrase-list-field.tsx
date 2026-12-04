"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <p className="t-body-sm text-text-secondary">
          Shown one after another under your name. Up to 6 phrases, 30
          characters each.
        </p>
        <span className="t-caption shrink-0 text-text-secondary">
          {phrases.length} of 6
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {phrases.map((phrase, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <Input
              aria-label={`Typing phrase ${idx + 1}`}
              value={phrase}
              maxLength={30}
              placeholder="BUILDING WEB PLATFORMS"
              onChange={(e) => {
                const next = [...phrases];
                next[idx] = e.target.value;
                onChange(next);
              }}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange(phrases.filter((_, i) => i !== idx))}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>

      {phrases.length < 6 ? (
        <Button
          type="button"
          variant="surface"
          size="sm"
          onClick={() => onChange([...phrases, ""])}
          className="self-start"
        >
          Add phrase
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
