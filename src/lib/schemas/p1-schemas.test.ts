import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { updateSiteContentSchema } from "@/lib/schemas/content/site-content";
import {
  developerRoleInputSchema,
  roleSlugSchema,
} from "@/lib/schemas/developer-roles/developer-role";
import { updateResumeSchema } from "@/lib/schemas/links/resume";
import { socialLinkInputSchema } from "@/lib/schemas/links/social-link";
import { updateProfileSchema } from "@/lib/schemas/profile/profile";
import { projectInputSchema, projectSlugSchema } from "@/lib/schemas/projects/project";
import { skillInputSchema } from "@/lib/schemas/skills/skill";

describe("P1 Zod schemas", () => {
  it("accepts a valid profile with empty cycling phrases", () => {
    const parsed = updateProfileSchema.safeParse({
      fullName: "Rahul Singhadiya",
      location: "India",
      email: "RAHUL@EXAMPLE.COM",
      pronouns: "he/him",
      description: "Fresher BCA developer.",
      cyclingPhrases: [],
      availability: "OPEN_TO_WORK",
      availabilityLabel: "Open to work",
    });

    assert.equal(parsed.success, true);
    if (parsed.success) {
      assert.equal(parsed.data.email, "rahul@example.com");
    }
  });

  it("rejects unknown keys and javascript URLs on profile", () => {
    const parsed = updateProfileSchema.safeParse({
      fullName: "Rahul",
      photoUrl: "javascript:alert(1)",
      location: "India",
      email: "rahul@example.com",
      description: "Dev",
      cyclingPhrases: [],
      availability: "OPEN_TO_WORK",
      availabilityLabel: "Open",
      isAdmin: true,
    });

    assert.equal(parsed.success, false);
  });

  it("validates developer role slugs and rejects uppercase or spaces", () => {
    assert.equal(roleSlugSchema.safeParse("backend-engineer").success, true);
    assert.equal(roleSlugSchema.safeParse("Backend Engineer").success, false);
    assert.equal(
      developerRoleInputSchema.safeParse({
        name: "Backend Engineer",
        slug: "backend-engineer",
        summary: "Builds APIs and schemas.",
      }).success,
      true,
    );
  });

  it("validates skill input and defaults developerRoleIds to empty array", () => {
    const parsed = skillInputSchema.safeParse({ name: "TypeScript" });
    assert.equal(parsed.success, true);
    if (parsed.success) {
      assert.deepEqual(parsed.data.developerRoleIds, []);
    }
  });

  it("validates project slugs and rejects non-http repo URLs", () => {
    assert.equal(projectSlugSchema.safeParse("campus-notes-api").success, true);
    assert.equal(projectSlugSchema.safeParse("campus_notes").success, false);

    const parsed = projectInputSchema.safeParse({
      title: "Campus Notes",
      slug: "campus-notes",
      tagline: "API for semester notes.",
      summary: "Structured notes API.",
      problem: "Hard to find older PDFs.",
      solution: "Indexed PostgreSQL API.",
      repoUrl: "ftp://example.com/repo",
    });
    assert.equal(parsed.success, false);
  });

  it("validates social link platform enum", () => {
    assert.equal(
      socialLinkInputSchema.safeParse({
        platform: "GITHUB",
        label: "GitHub",
        url: "https://github.com/example",
      }).success,
      true,
    );
    assert.equal(
      socialLinkInputSchema.safeParse({
        platform: "UNKNOWN",
        label: "Other",
        url: "https://example.com",
      }).success,
      false,
    );
  });

  it("requires HTTPS and .pdf extension for resume updates", () => {
    assert.equal(
      updateResumeSchema.safeParse({
        url: "https://res.cloudinary.com/demo/raw/upload/resume.pdf",
        publicId: "resume",
        fileName: "Rahul-Resume.pdf",
      }).success,
      true,
    );
    assert.equal(
      updateResumeSchema.safeParse({
        url: "http://res.cloudinary.com/demo/raw/upload/resume.pdf",
        publicId: "resume",
        fileName: "Rahul-Resume.pdf",
      }).success,
      false,
    );
    assert.equal(
      updateResumeSchema.safeParse({
        url: "https://res.cloudinary.com/demo/raw/upload/resume.docx",
        publicId: "resume",
        fileName: "Rahul-Resume.docx",
      }).success,
      false,
    );
  });

  it("allows empty site content values so callers can fall back to defaults", () => {
    const parsed = updateSiteContentSchema.safeParse({
      entries: [{ key: "footer.note", value: "" }],
    });
    assert.equal(parsed.success, true);

    assert.equal(
      updateSiteContentSchema.safeParse({
        entries: [{ key: "unknown.injected.key", value: "nope" }],
      }).success,
      false,
    );
  });

  it("rejects oversized strings, null bytes in slugs, and extra keys on projects", () => {
    const oversizedTitle = "a".repeat(200);
    assert.equal(
      projectInputSchema.safeParse({
        title: oversizedTitle,
        slug: "valid-slug",
        tagline: "Tagline",
        summary: "Summary",
        problem: "Problem",
        solution: "Solution",
      }).success,
      false,
    );

    assert.equal(projectSlugSchema.safeParse("bad\0slug").success, false);
    assert.equal(projectSlugSchema.safeParse("café-app").success, false);

    assert.equal(
      projectInputSchema.safeParse({
        title: "Valid",
        slug: "valid-slug",
        tagline: "Tagline",
        summary: "Summary",
        problem: "Problem",
        solution: "Solution",
        role: "ADMIN",
      }).success,
      false,
    );
  });
});
