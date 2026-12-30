import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { toPublicTimelineProject } from "@/utils/about/timeline";

describe("toPublicTimelineProject", () => {
  it("hides unpublished project slug and title from public visitors", () => {
    assert.equal(
      toPublicTimelineProject({
        slug: "secret-draft",
        title: "Secret Draft",
        isPublished: false,
      }),
      null,
    );
  });

  it("returns only slug and title for published projects", () => {
    assert.deepEqual(
      toPublicTimelineProject({
        slug: "campus-notes-api",
        title: "Campus Notes API",
        isPublished: true,
      }),
      {
        slug: "campus-notes-api",
        title: "Campus Notes API",
      },
    );
  });

  it("returns null when no project is linked", () => {
    assert.equal(toPublicTimelineProject(null), null);
  });
});
