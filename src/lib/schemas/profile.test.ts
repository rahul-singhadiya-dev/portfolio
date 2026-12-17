import { describe, expect, it } from "vitest";
import { saveProfileSchema, saveResumeSchema } from "./profile";

describe("saveProfileSchema", () => {
  const valid = {
    name: "Rahul Singhadiya",
    role: "Full-Stack Developer",
    description: "Building clean web apps.",
    location: "India",
    pronouns: "he/him",
    typingPhrases: ["BUILDING WEB PLATFORMS", "REST APIS"],
    availabilityEnabled: true,
    availabilityText: "Open to work",
  };

  it("accepts a valid profile", () => {
    expect(saveProfileSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects more than 6 typing phrases", () => {
    const result = saveProfileSchema.safeParse({
      ...valid,
      typingPhrases: ["1", "2", "3", "4", "5", "6", "7"],
    });
    expect(result.success).toBe(false);
  });

  it("rejects a typing phrase over 30 characters", () => {
    const result = saveProfileSchema.safeParse({
      ...valid,
      typingPhrases: ["A".repeat(31)],
    });
    expect(result.success).toBe(false);
  });

  it("requires photoAlt when photoUrl is provided", () => {
    const result = saveProfileSchema.safeParse({
      ...valid,
      photoUrl: "https://res.cloudinary.com/demo/image/upload/avatar.jpg",
      photoAlt: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("saveResumeSchema", () => {
  it("accepts null fields for removing a resume", () => {
    const result = saveResumeSchema.safeParse({
      publicId: null,
      url: null,
      fileName: null,
      sizeBytes: null,
    });
    expect(result.success).toBe(true);
  });

  it("rejects files over 5 MB", () => {
    const result = saveResumeSchema.safeParse({
      publicId: "rs/resume",
      url: "https://res.cloudinary.com/demo/raw/upload/resume.pdf",
      fileName: "resume.pdf",
      sizeBytes: 5 * 1024 * 1024 + 1,
    });
    expect(result.success).toBe(false);
  });
});
