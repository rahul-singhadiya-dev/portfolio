import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { normalizeCallbackUrl } from "@/utils/auth/callback-url";

describe("normalizeCallbackUrl", () => {
  it("allows safe relative admin paths", () => {
    assert.equal(normalizeCallbackUrl("/admin/projects"), "/admin/projects");
    assert.equal(normalizeCallbackUrl("/admin/skills?tab=roles"), "/admin/skills?tab=roles");
  });

  it("rejects open redirects, protocol-relative URLs, backslashes, and sign-in loops", () => {
    assert.equal(normalizeCallbackUrl("https://evil.example"), "/admin");
    assert.equal(normalizeCallbackUrl("//evil.example/admin"), "/admin");
    assert.equal(normalizeCallbackUrl("/\\evil.example"), "/admin");
    assert.equal(normalizeCallbackUrl("/sign-in"), "/admin");
    assert.equal(normalizeCallbackUrl(undefined), "/admin");
  });
});
