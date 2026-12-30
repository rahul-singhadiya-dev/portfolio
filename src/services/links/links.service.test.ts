import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildResumeDownloadUrl,
  sanitizeDownloadFileName,
} from "@/utils/links/resume-download";

describe("resume download helpers", () => {
  it("sanitizes unsafe filename characters and keeps .pdf extension", () => {
    assert.equal(sanitizeDownloadFileName("Rahul Singhadiya/CV"), "Rahul-Singhadiya-CV.pdf");
    assert.equal(sanitizeDownloadFileName("Rahul-Resume.pdf"), "Rahul-Resume.pdf");
    assert.equal(sanitizeDownloadFileName("../../secret\0.pdf"), "secret-.pdf");
    assert.equal(sanitizeDownloadFileName(""), "resume.pdf");
  });

  it("injects Cloudinary attachment flag once without extension", () => {
    const url = buildResumeDownloadUrl(
      "https://res.cloudinary.com/demo/raw/upload/singhadiya/resume.pdf",
      "Rahul Resume.pdf",
    );
    assert.equal(
      url,
      "https://res.cloudinary.com/demo/raw/upload/fl_attachment:Rahul-Resume/singhadiya/resume.pdf",
    );
    assert.equal(buildResumeDownloadUrl(url, "Rahul Resume.pdf"), url);
  });

  it("rejects non-HTTPS resume URLs", () => {
    assert.throws(
      () => buildResumeDownloadUrl("http://example.com/resume.pdf", "resume.pdf"),
      /HTTPS/,
    );
  });
});
