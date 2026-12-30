import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  extractClientIp,
  hashRateLimitIdentifier,
} from "@/utils/security/rate-limit";

describe("rate limit pure helpers", () => {
  it("hashes identifiers deterministically after trimming and lowercasing", () => {
    const a = hashRateLimitIdentifier("  192.0.2.10 ");
    const b = hashRateLimitIdentifier("192.0.2.10");
    assert.equal(a, b);
    assert.equal(a.length, 64);
    assert.equal(a.includes("192.0.2.10"), false);
  });

  it("prefers x-vercel-forwarded-for over spoofable x-forwarded-for", () => {
    const req = new Request("http://localhost/api/resume", {
      headers: {
        "x-forwarded-for": "1.2.3.4",
        "x-real-ip": "198.51.100.7",
        "x-vercel-forwarded-for": "203.0.113.5, 198.51.100.7",
      },
    });
    assert.equal(extractClientIp(req), "203.0.113.5");
  });

  it("prefers x-real-ip over x-forwarded-for when vercel header is absent", () => {
    const req = new Request("http://localhost/api/resume", {
      headers: {
        "x-forwarded-for": "1.2.3.4",
        "x-real-ip": "198.51.100.7",
      },
    });
    assert.equal(extractClientIp(req), "198.51.100.7");
  });

  it("falls back to unknown when no IP header is present", () => {
    const req = new Request("http://localhost/api/resume");
    assert.equal(extractClientIp(req), "unknown");
  });
});
