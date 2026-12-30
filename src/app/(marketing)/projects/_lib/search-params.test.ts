import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildProjectsHref,
  parseProjectsSearchParams,
} from "@/app/(marketing)/projects/_lib/search-params";
import { ALL_ROLES_SLUG } from "@/store/role-lens-slice";

const ALLOWED = ["full-stack-developer", "backend-engineer"] as const;

describe("projects search params", () => {
  it("returns matching slug when valid and known", () => {
    assert.equal(
      parseProjectsSearchParams({ role: "backend-engineer" }, ALLOWED),
      "backend-engineer",
    );
  });

  it("falls back to all for unknown or invalid role params", () => {
    assert.equal(
      parseProjectsSearchParams({ role: "nonexistent" }, ALLOWED),
      ALL_ROLES_SLUG,
    );
    assert.equal(
      parseProjectsSearchParams({ role: "BAD SLUG!" }, ALLOWED),
      ALL_ROLES_SLUG,
    );
    assert.equal(parseProjectsSearchParams({}, ALLOWED), ALL_ROLES_SLUG);
  });

  it("builds clean shareable project URLs", () => {
    assert.equal(buildProjectsHref(), "/projects");
    assert.equal(buildProjectsHref(ALL_ROLES_SLUG), "/projects");
    assert.equal(
      buildProjectsHref("backend-engineer"),
      "/projects?role=backend-engineer",
    );
  });
});
