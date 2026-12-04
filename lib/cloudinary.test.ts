import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  createSignedUploadParams,
  MAX_UPLOAD_BYTES,
  uploadSignRequestSchema,
} from "./cloudinary";

describe("uploadSignRequestSchema", () => {
  it("accepts valid image upload requests", () => {
    const res = uploadSignRequestSchema.safeParse({
      kind: "project",
      mimeType: "image/webp",
      sizeBytes: 1024 * 500,
    });
    expect(res.success).toBe(true);
  });

  it("rejects non-PDF files for resume uploads", () => {
    const res = uploadSignRequestSchema.safeParse({
      kind: "resume",
      mimeType: "image/png",
      sizeBytes: 1024 * 100,
    });
    expect(res.success).toBe(false);
  });

  it("rejects files larger than 5 MB", () => {
    const res = uploadSignRequestSchema.safeParse({
      kind: "avatar",
      mimeType: "image/jpeg",
      sizeBytes: MAX_UPLOAD_BYTES + 1,
    });
    expect(res.success).toBe(false);
  });
});

describe("createSignedUploadParams", () => {
  beforeEach(() => {
    process.env.CLOUDINARY_CLOUD_NAME = "demo";
    process.env.CLOUDINARY_API_KEY = "key123";
    process.env.CLOUDINARY_API_SECRET = "secret456";
  });

  it("returns signed upload parameters for images and raw PDFs", () => {
    const imgParams = createSignedUploadParams({
      kind: "project",
      mimeType: "image/png",
      sizeBytes: 1024,
    });
    expect(imgParams.resourceType).toBe("image");
    expect(imgParams.folder).toBe("rs-portfolio/projects");
    expect(imgParams.signature).toBeTruthy();

    const pdfParams = createSignedUploadParams({
      kind: "resume",
      mimeType: "application/pdf",
      sizeBytes: 1024,
    });
    expect(pdfParams.resourceType).toBe("raw");
    expect(pdfParams.folder).toBe("rs-portfolio/resume");
  });

  it("falls back to CLOUDINARY_URL when individual vars are unset", () => {
    delete process.env.CLOUDINARY_CLOUD_NAME;
    delete process.env.CLOUDINARY_API_KEY;
    delete process.env.CLOUDINARY_API_SECRET;
    process.env.CLOUDINARY_URL = "cloudinary://key999:sec999@mycloud99";

    const params = createSignedUploadParams({
      kind: "avatar",
      mimeType: "image/png",
      sizeBytes: 1024,
    });

    expect(params.cloudName).toBe("mycloud99");
    expect(params.apiKey).toBe("key999");
    expect(params.signature).toBeTruthy();
    delete process.env.CLOUDINARY_URL;
  });
});
