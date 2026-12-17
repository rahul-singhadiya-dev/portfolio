"use client";

import * as React from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

export interface UploadedImageValue {
  url: string;
  publicId: string;
  alt: string;
  width: number;
  height: number;
}

interface SignedUploadResponse {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  resourceType: "image" | "raw";
  signature: string;
}

export function ImageUploader({
  kind,
  variant = "media",
  value,
  onChange,
  disabled = false,
}: {
  kind: "avatar" | "about" | "project";
  variant?: "avatar" | "media";
  value: UploadedImageValue | null;
  onChange: (next: UploadedImageValue | null) => void;
  disabled?: boolean;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = React.useState(false);
  const [progress, setProgress] = React.useState<number | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  async function uploadFile(file: File) {
    setError(null);

    if (!ALLOWED_TYPES.has(file.type)) {
      setError("Use a JPG, PNG or WebP file.");
      return;
    }

    if (file.size > MAX_BYTES) {
      setError("That file is over 5 MB. Try a smaller one.");
      return;
    }

    setProgress(5);

    try {
      const signRes = await fetch("/api/upload/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          mimeType: file.type,
          sizeBytes: file.size,
        }),
      });

      if (!signRes.ok) {
        setProgress(null);
        setError("Couldn't start upload. Try again.");
        return;
      }

      const signed = (await signRes.json()) as SignedUploadResponse;

      const uploaded = await new Promise<{
        secure_url: string;
        public_id: string;
        width: number;
        height: number;
      }>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open(
          "POST",
          `https://api.cloudinary.com/v1_1/${signed.cloudName}/${signed.resourceType}/upload`,
        );

        xhr.upload.onprogress = (ev) => {
          if (ev.lengthComputable) {
            setProgress(Math.max(10, Math.round((ev.loaded / ev.total) * 100)));
          }
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            let message = "Upload failed";
            try {
              const errBody = JSON.parse(xhr.responseText) as {
                error?: { message?: string };
              };
              if (errBody.error?.message) {
                message = errBody.error.message;
              }
            } catch {
              // ignore non-JSON error body
            }
            reject(new Error(message));
          }
        };
        xhr.onerror = () => reject(new Error("Network error"));

        const formData = new FormData();
        formData.append("file", file);
        formData.append("api_key", signed.apiKey);
        formData.append("timestamp", String(signed.timestamp));
        formData.append("signature", signed.signature);
        formData.append("folder", signed.folder);
        xhr.send(formData);
      });

      onChange({
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        alt: value?.alt ?? "",
        width: uploaded.width || 1200,
        height: uploaded.height || 750,
      });
      setProgress(null);
    } catch (err) {
      setProgress(null);
      setError(
        err instanceof Error && err.message !== "Upload failed"
          ? err.message
          : "Upload failed. Check your connection and try again.",
      );
    }
  }

  function handleRemove() {
    const previous = value;
    onChange(null);
    if (previous) {
      toast("Image removed.", {
        duration: 10000,
        action: {
          label: "Undo",
          onClick: () => onChange(previous),
        },
      });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        disabled={disabled || progress !== null}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void uploadFile(file);
          e.target.value = "";
        }}
      />

      {value ? (
        <div className="flex flex-col gap-3">
          <div
            className={cn(
              "relative overflow-hidden bg-background",
              variant === "avatar"
                ? "h-40 w-40 rounded-[var(--radius-pill)]"
                : "aspect-[16/10] w-full max-w-[480px] rounded-[var(--radius-media)]",
            )}
          >
            <Image
              src={value.url}
              alt={value.alt || "Uploaded preview"}
              width={value.width}
              height={value.height}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className="t-button text-text-primary hover:underline underline-offset-4 cursor-pointer"
            >
              Replace
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={handleRemove}
              className="t-button text-danger hover:underline underline-offset-4 cursor-pointer"
            >
              Remove
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor={`alt-${kind}-${value.publicId}`}>Alt text</Label>
            <Input
              id={`alt-${kind}-${value.publicId}`}
              placeholder="Describe the image for screen readers"
              value={value.alt}
              disabled={disabled}
              onChange={(e) =>
                onChange({
                  ...value,
                  alt: e.target.value,
                })
              }
            />
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer.files?.[0];
            if (file) void uploadFile(file);
          }}
          onPaste={(e) => {
            const file = e.clipboardData.files?.[0];
            if (file) void uploadFile(file);
          }}
          className={cn(
            "relative flex flex-col items-center justify-center gap-1.5 border-[1.5px] border-border-field bg-surface p-6 text-center transition-transform duration-200 cursor-pointer",
            variant === "avatar"
              ? "h-40 w-40 rounded-[var(--radius-pill)]"
              : "aspect-[16/10] w-full max-w-[480px] rounded-[var(--radius-tile)]",
            dragOver && "scale-[1.02] border-2 border-text-primary",
          )}
        >
          {progress !== null ? (
            <div className="flex w-full max-w-[200px] flex-col items-center gap-2">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-background">
                <div
                  className="h-full bg-primary transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="t-caption text-text-secondary">
                Uploading... {progress}%
              </span>
            </div>
          ) : (
            <>
              <span className="t-button text-text-primary">
                Drop an image or browse
              </span>
              <span className="t-caption text-text-secondary">
                JPG, PNG or WebP, up to 5 MB
              </span>
            </>
          )}
        </div>
      )}

      {error ? (
        <p role="alert" className="t-body-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
