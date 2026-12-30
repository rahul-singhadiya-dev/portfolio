import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { certificateInputSchema } from "@/lib/schemas/about/certificate";
import { educationInputSchema } from "@/lib/schemas/about/education";
import { timelineEntryInputSchema } from "@/lib/schemas/about/timeline-entry";

describe("P2 About Zod schemas", () => {
  it("validates education year ordering and allows ongoing study", () => {
    assert.equal(
      educationInputSchema.safeParse({
        institution: "Example University",
        qualification: "BCA",
        startYear: 2023,
        endYear: null,
      }).success,
      true,
    );
    assert.equal(
      educationInputSchema.safeParse({
        institution: "Example University",
        qualification: "BCA",
        startYear: 2026,
        endYear: 2023,
      }).success,
      false,
    );
  });

  it("rejects extra keys and javascript URLs on timeline entries", () => {
    assert.equal(
      timelineEntryInputSchema.safeParse({
        title: "Shipped API",
        description: "Built REST endpoints.",
        happenedOn: "2026-10-15",
        linkUrl: "https://github.com/example",
      }).success,
      true,
    );
    assert.equal(
      timelineEntryInputSchema.safeParse({
        title: "Shipped API",
        description: "Built REST endpoints.",
        happenedOn: "2026-10-15",
        linkUrl: "javascript:alert(1)",
      }).success,
      false,
    );
    assert.equal(
      timelineEntryInputSchema.safeParse({
        title: "Shipped API",
        description: "Built REST endpoints.",
        happenedOn: "2026-10-15",
        role: "ADMIN",
      }).success,
      false,
    );
  });

  it("validates certificate records and rejects non-http credential URLs", () => {
    assert.equal(
      certificateInputSchema.safeParse({
        title: "Cloud Practitioner",
        issuer: "AWS",
        issuedOn: "2026-09-01",
        credentialUrl: "https://example.com/cert",
      }).success,
      true,
    );
    assert.equal(
      certificateInputSchema.safeParse({
        title: "Cloud Practitioner",
        issuer: "AWS",
        issuedOn: "2026-09-01",
        credentialUrl: "ftp://example.com/cert",
      }).success,
      false,
    );
    assert.equal(
      certificateInputSchema.safeParse({
        title: "Cloud Practitioner",
        issuer: "AWS",
        issuedOn: "not-a-date",
      }).success,
      false,
    );
    assert.equal(
      timelineEntryInputSchema.safeParse({
        title: "Invalid date",
        description: "Test.",
        happenedOn: "not-a-date",
      }).success,
      false,
    );
  });
});
