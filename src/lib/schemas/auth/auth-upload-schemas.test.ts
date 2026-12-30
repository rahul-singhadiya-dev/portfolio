import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { signInSchema } from "@/lib/schemas/auth/sign-in";
import { reorderDeveloperRolesSchema } from "@/lib/schemas/developer-roles/developer-role";
import { reorderProjectsSchema } from "@/lib/schemas/projects/project";
import { uploadSignatureRequestSchema } from "@/lib/schemas/uploads/upload-signature";

describe("P3 auth & upload schemas", () => {
  it("normalizes sign-in email to lowercase and rejects empty password or extra keys", () => {
    const ok = signInSchema.safeParse({
      email: "  ADMIN@EXAMPLE.COM ",
      password: "secret-password",
    });
    assert.equal(ok.success, true);
    if (ok.success) {
      assert.equal(ok.data.email, "admin@example.com");
    }

    assert.equal(
      signInSchema.safeParse({ email: "admin@example.com", password: "" }).success,
      false,
    );
    assert.equal(
      signInSchema.safeParse({
        email: "admin@example.com",
        password: "secret",
        role: "ADMIN",
      }).success,
      false,
    );
  });

  it("validates upload signature request purpose and file size cap", () => {
    assert.equal(
      uploadSignatureRequestSchema.safeParse({
        purpose: "project-cover",
        contentType: "image/webp",
        fileSizeBytes: 512 * 1024,
      }).success,
      true,
    );
    assert.equal(
      uploadSignatureRequestSchema.safeParse({
        purpose: "arbitrary-folder",
        contentType: "image/webp",
        fileSizeBytes: 1000,
      }).success,
      false,
    );
    assert.equal(
      uploadSignatureRequestSchema.safeParse({
        purpose: "resume",
        contentType: "application/pdf",
        fileSizeBytes: 11 * 1024 * 1024,
      }).success,
      false,
    );
  });

  it("rejects duplicate IDs in reorder payloads", () => {
    assert.equal(
      reorderProjectsSchema.safeParse({ orderedIds: ["a", "a"] }).success,
      false,
    );
    assert.equal(
      reorderDeveloperRolesSchema.safeParse({ orderedIds: ["x", "y"] }).success,
      true,
    );
    assert.equal(
      reorderDeveloperRolesSchema.safeParse({ orderedIds: ["x", "x"] }).success,
      false,
    );
  });
});
