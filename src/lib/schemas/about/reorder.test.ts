import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { reorderAboutEntriesSchema } from "@/lib/schemas/about/reorder";

describe("reorderAboutEntriesSchema", () => {
  it("accepts valid list types with unique IDs", () => {
    assert.equal(
      reorderAboutEntriesSchema.safeParse({
        list: "education",
        orderedIds: ["edu-1", "edu-2"],
      }).success,
      true,
    );
    assert.equal(
      reorderAboutEntriesSchema.safeParse({
        list: "timeline",
        orderedIds: ["tl-1"],
      }).success,
      true,
    );
    assert.equal(
      reorderAboutEntriesSchema.safeParse({
        list: "certificates",
        orderedIds: ["cert-1", "cert-2"],
      }).success,
      true,
    );
  });

  it("rejects unknown list names, empty lists, and duplicate IDs", () => {
    assert.equal(
      reorderAboutEntriesSchema.safeParse({
        list: "users",
        orderedIds: ["u-1"],
      }).success,
      false,
    );
    assert.equal(
      reorderAboutEntriesSchema.safeParse({
        list: "education",
        orderedIds: [],
      }).success,
      false,
    );
    assert.equal(
      reorderAboutEntriesSchema.safeParse({
        list: "certificates",
        orderedIds: ["c-1", "c-1"],
      }).success,
      false,
    );
  });
});
