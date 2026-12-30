"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { FieldError } from "@/components/feedback/field-error";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { UploadPurpose } from "@/lib/schemas/uploads/upload-signature";

type UploadedAsset = {
  url: string;
  publicId: string;
  fileName: string;
};

type SignatureResponse = {
  data: {
    cloudName: string;
    apiKey: string;
    timestamp: number;
    folder: string;
    resourceType: "image" | "raw";
    signature: string;
  };
};

type ImageUploaderProps = {
  id: string;
  label: string;
  purpose: UploadPurpose;
  accept?: string;
  maxSizeBytes?: number;
  onUploaded: (asset: UploadedAsset) => void;
};

const UPLOAD_TIMEOUT_MS = 30_000;

export function ImageUploader({
  id,
  label,
  purpose,
  accept = "image/jpeg,image/png,image/webp",
  maxSizeBytes = 5 * 1024 * 1024,
  onUploaded,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setError(null);
    const allowedTypes = accept
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);
    if (allowedTypes.length > 0 && !allowedTypes.includes(file.type.toLowerCase())) {
      setError("Unsupported file type.");
      return;
    }
    if (file.size > maxSizeBytes) {
      setError(`File must be ${Math.round(maxSizeBytes / (1024 * 1024))} MB or smaller.`);
      return;
    }

    setUploading(true);
    try {
      const sigRes = await fetch("/api/uploads/signature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
        body: JSON.stringify({
          purpose,
          contentType: file.type,
          fileSizeBytes: file.size,
        }),
      });

      const sigJson = (await sigRes.json()) as Partial<SignatureResponse> & {
        error?: { message?: string };
      };
      if (!sigRes.ok || !sigJson.data) {
        setError(sigJson.error?.message || "Couldn't start the upload.");
        return;
      }

      const { cloudName, apiKey, timestamp, folder, resourceType, signature } =
        sigJson.data;
      const uploadForm = new FormData();
      uploadForm.append("file", file);
      uploadForm.append("api_key", apiKey);
      uploadForm.append("timestamp", String(timestamp));
      uploadForm.append("folder", folder);
      uploadForm.append("signature", signature);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/${resourceType}/upload`,
        {
          method: "POST",
          body: uploadForm,
          signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
        },
      );

      if (!uploadRes.ok) {
        setError("That file didn't upload. Try again.");
        return;
      }

      const uploaded = (await uploadRes.json()) as {
        secure_url?: string;
        public_id?: string;
      };
      if (!uploaded.secure_url || !uploaded.public_id) {
        setError("Upload response was incomplete.");
        return;
      }

      onUploaded({
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        fileName: file.name,
      });
    } catch {
      setError("Upload failed. Your typed text is still here.");
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-3">
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          disabled={uploading}
          className="sr-only"
        />
        <Button
          type="button"
          variant="outline"
          size="md"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="size-4" strokeWidth={1.75} aria-hidden="true" />
          {uploading ? "Uploading" : "Choose file"}
        </Button>
      </div>
      <FieldError message={error} />
    </div>
  );
}
