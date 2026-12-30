import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { AppError } from "@/lib/api/response";
import { getEnv } from "@/lib/config/env";
import { logger } from "@/lib/logging/logger";

function ensureCloudinaryConfigured(): {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
} {
  const env = getEnv();
  if (
    !env.CLOUDINARY_CLOUD_NAME ||
    !env.CLOUDINARY_API_KEY ||
    !env.CLOUDINARY_API_SECRET
  ) {
    throw new AppError(
      503,
      "UNAVAILABLE",
      "Uploads are not configured right now.",
    );
  }

  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  return {
    cloudName: env.CLOUDINARY_CLOUD_NAME,
    apiKey: env.CLOUDINARY_API_KEY,
    apiSecret: env.CLOUDINARY_API_SECRET,
  };
}

export type SignedUploadParams = {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  resourceType: "image" | "raw";
  signature: string;
};

export function createCloudinaryUploadSignature(options: {
  folder: string;
  resourceType: "image" | "raw";
}): SignedUploadParams {
  const { cloudName, apiKey, apiSecret } = ensureCloudinaryConfigured();
  const timestamp = Math.floor(Date.now() / 1000);
  const paramsToSign = {
    folder: options.folder,
    timestamp,
  };
  const signature = cloudinary.utils.api_sign_request(paramsToSign, apiSecret);

  return {
    cloudName,
    apiKey,
    timestamp,
    folder: options.folder,
    resourceType: options.resourceType,
    signature,
  };
}

export async function deleteCloudinaryAsset(
  publicId: string | null | undefined,
  resourceType: "image" | "raw" = "image",
): Promise<void> {
  if (!publicId) {
    return;
  }

  try {
    ensureCloudinaryConfigured();
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (err: unknown) {
    logger.warn("Failed to remove old Cloudinary asset", {
      code: "UNAVAILABLE",
      err,
      meta: { resourceType },
    });
  }
}
