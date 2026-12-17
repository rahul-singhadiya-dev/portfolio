"use client";

import * as React from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024;

export interface ResumeValue {
  publicId: string | null;
  url: string | null;
  fileName: string | null;
  sizeBytes: number | null;
}

function formatBytes(bytes: number | null): string {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ResumeUploader({
  value,
  onSaveResume,
  disabled = false,
}: {
  value: ResumeValue;
  onSaveResume: (next: ResumeValue) => Promise<boolean>;
  disabled?: boolean;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = React.useState(false);
  const [progress, setProgress] = React.useState<number | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  async function uploadPdf(file: File) {
    setError(null);

    if (file.type !== "application/pdf") {
      setError("Use a PDF file.");
      return;
    }

    if (file.size > MAX_BYTES) {
      setError("That file is over 5 MB. Try a smaller one.");
      return;
    }

    setProgress(10);

    try {
      const signRes = await fetch("/api/upload/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "resume",
          mimeType: file.type,
          sizeBytes: file.size,
        }),
      });

      if (!signRes.ok) {
        setProgress(null);
        setError("Couldn't start upload. Try again.");
        return;
      }

      const signed = (await signRes.json()) as {
        cloudName: string;
        apiKey: string;
        timestamp: number;
        folder: string;
        resourceType: string;
        signature: string;
      };

      const uploaded = await new Promise<{
        secure_url: string;
        public_id: string;
      }>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open(
          "POST",
          `https://api.cloudinary.com/v1_1/${signed.cloudName}/${signed.resourceType}/upload`,
        );

        xhr.upload.onprogress = (ev) => {
          if (ev.lengthComputable) {
            setProgress(Math.max(15, Math.round((ev.loaded / ev.total) * 100)));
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

      await onSaveResume({
        publicId: uploaded.public_id,
        url: uploaded.secure_url,
        fileName: file.name,
        sizeBytes: file.size,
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

  async function handleRemove() {
    const prev = value;
    const ok = await onSaveResume({
      publicId: null,
      url: null,
      fileName: null,
      sizeBytes: null,
    });
    if (ok && prev.url) {
      toast("Resume removed.", {
        duration: 10000,
        action: {
          label: "Undo",
          onClick: () => {
            void onSaveResume(prev);
          },
        },
      });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="sr-only"
        disabled={disabled || progress !== null}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void uploadPdf(file);
          e.target.value = "";
        }}
      />

      {value.url ? (
        <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-tile)] border-[1.5px] border-border-field bg-surface p-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="t-body-sm truncate text-text-primary">
              {value.fileName ?? "Resume.pdf"}
            </p>
            {value.sizeBytes ? (
              <p className="t-caption text-text-secondary">
                {formatBytes(value.sizeBytes)}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={value.url}
              target="_blank"
              rel="noopener noreferrer"
              className="t-button text-text-primary hover:underline underline-offset-4"
            >
              Preview
            </a>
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
            if (file) void uploadPdf(file);
          }}
          className={cn(
            "flex min-h-[120px] flex-col items-center justify-center gap-1 rounded-[var(--radius-tile)] border-[1.5px] border-border-field bg-surface p-5 text-center transition-transform duration-200 cursor-pointer",
            dragOver && "scale-[1.02] border-2 border-text-primary",
          )}
        >
          {progress !== null ? (
            <span className="t-caption text-text-secondary">
              Uploading... {progress}%
            </span>
          ) : (
            <>
              <span className="t-button text-text-primary">
                Upload your resume
              </span>
              <span className="t-caption text-text-secondary">
                PDF, up to 5 MB.
              </span>
            </>
          )}
        </div>
      )}

      <p className="t-caption text-text-secondary">
        This file powers the Download resume button on your home page.
      </p>

      {error ? (
        <p role="alert" className="t-body-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
