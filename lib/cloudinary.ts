import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { z } from "zod";

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const ALLOWED_RESUME_MIME_TYPES = ["application/pdf"] as const;

export const uploadSignRequestSchema = z
  .object({
    kind: z.enum(["avatar", "about", "project", "resume"]),
    mimeType: z.string().trim().min(1),
    sizeBytes: z
      .number()
      .int()
      .positive("File size must be greater than zero.")
      .max(MAX_UPLOAD_BYTES, "That file is over 5 MB. Try a smaller one."),
  })
  .superRefine((data, ctx) => {
    if (data.kind === "resume") {
      if (
        !ALLOWED_RESUME_MIME_TYPES.includes(
          data.mimeType as (typeof ALLOWED_RESUME_MIME_TYPES)[number],
        )
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Use a PDF file.",
          path: ["mimeType"],
        });
      }
      return;
    }

    if (
      !ALLOWED_IMAGE_MIME_TYPES.includes(
        data.mimeType as (typeof ALLOWED_IMAGE_MIME_TYPES)[number],
      )
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Use a JPG, PNG or WebP file.",
        path: ["mimeType"],
      });
    }
  });

export type UploadSignRequest = z.infer<typeof uploadSignRequestSchema>;

function parseCloudinaryUrl(rawUrl: string | undefined) {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "cloudinary:") return null;
    const cloudName = parsed.hostname;
    const apiKey = decodeURIComponent(parsed.username);
    const apiSecret = decodeURIComponent(parsed.password);
    if (!cloudName || !apiKey || !apiSecret) return null;
    return { cloudName, apiKey, apiSecret };
  } catch {
    return null;
  }
}

function getCloudinaryConfig() {
  const fromUrl = parseCloudinaryUrl(process.env.CLOUDINARY_URL);
  const cloudName =
    process.env.CLOUDINARY_CLOUD_NAME?.trim() || fromUrl?.cloudName;
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() || fromUrl?.apiKey;
  const apiSecret =
    process.env.CLOUDINARY_API_SECRET?.trim() || fromUrl?.apiSecret;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary environment variables are not configured.");
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return { cloudName, apiKey, apiSecret };
}

const FOLDER_MAP: Record<UploadSignRequest["kind"], string> = {
  avatar: "rs-portfolio/avatar",
  about: "rs-portfolio/about",
  project: "rs-portfolio/projects",
  resume: "rs-portfolio/resume",
};

export function createSignedUploadParams(input: UploadSignRequest) {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = FOLDER_MAP[input.kind];
  const resourceType = input.kind === "resume" ? "raw" : "image";

  const paramsToSign = {
    folder,
    timestamp,
  };

  const signature = cloudinary.utils.api_sign_request(paramsToSign, apiSecret);

  return {
    cloudName,
    apiKey,
    timestamp,
    folder,
    resourceType,
    signature,
  };
}

export async function deleteCloudinaryAsset(
  publicId: string,
  resourceType: "image" | "raw" = "image",
): Promise<void> {
  if (!publicId) return;
  getCloudinaryConfig();
  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
    invalidate: true,
  });
}

export async function deleteCloudinaryAssets(
  assets: Array<{ publicId: string; resourceType?: "image" | "raw" }>,
): Promise<void> {
  for (const asset of assets) {
    try {
      await deleteCloudinaryAsset(asset.publicId, asset.resourceType ?? "image");
    } catch (err) {
      console.error({
        action: "deleteCloudinaryAssets",
        publicId: asset.publicId,
        err,
      });
    }
  }
}
