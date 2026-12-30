import "server-only";
import { AppError } from "@/lib/api/response";
import type { UploadPurpose, UploadSignatureRequest } from "@/lib/schemas/uploads/upload-signature";
import {
  createCloudinaryUploadSignature,
  type SignedUploadParams,
} from "@/lib/uploads/cloudinary";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_RESUME_BYTES = 10 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const FOLDER_BY_PURPOSE: Record<UploadPurpose, string> = {
  "project-cover": "singhadiya-dev/projects/covers",
  "project-gallery": "singhadiya-dev/projects/gallery",
  "profile-photo": "singhadiya-dev/profile",
  certificate: "singhadiya-dev/certificates",
  resume: "singhadiya-dev/resume",
};

export function createUploadSignature(
  input: UploadSignatureRequest,
): SignedUploadParams {
  if (input.purpose === "resume") {
    if (input.contentType !== "application/pdf") {
      throw new AppError(400, "VALIDATION", "Resume must be a PDF file.");
    }
    if (input.fileSizeBytes > MAX_RESUME_BYTES) {
      throw new AppError(400, "VALIDATION", "Resume must be 10 MB or smaller.");
    }
    return createCloudinaryUploadSignature({
      folder: FOLDER_BY_PURPOSE.resume,
      resourceType: "raw",
    });
  }

  if (!ALLOWED_IMAGE_TYPES.has(input.contentType)) {
    throw new AppError(400, "VALIDATION", "Use a JPEG, PNG, or WebP image.");
  }
  if (input.fileSizeBytes > MAX_IMAGE_BYTES) {
    throw new AppError(400, "VALIDATION", "Image must be 5 MB or smaller.");
  }

  return createCloudinaryUploadSignature({
    folder: FOLDER_BY_PURPOSE[input.purpose],
    resourceType: "image",
  });
}
