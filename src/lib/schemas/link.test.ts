import { describe, expect, it } from "vitest";
import { upsertLinkSchema } from "./link";

describe("upsertLinkSchema", () => {
  it("accepts a valid email address for EMAIL platform", () => {
    const result = upsertLinkSchema.safeParse({
      platform: "EMAIL",
      url: "rahul@rahulsinghadiya.dev",
      handle: "rahul@rahulsinghadiya.dev",
      visible: true,
    });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email for EMAIL platform", () => {
    const result = upsertLinkSchema.safeParse({
      platform: "EMAIL",
      url: "https://rahul.dev",
      handle: "rahul",
      visible: true,
    });
    expect(result.success).toBe(false);
  });

  it("rejects http:// URL for GITHUB platform", () => {
    const result = upsertLinkSchema.safeParse({
      platform: "GITHUB",
      url: "http://github.com/rahul",
      handle: "@rahul",
      visible: true,
    });
    expect(result.success).toBe(false);
  });

  it("accepts https:// URL for LINKEDIN platform", () => {
    const result = upsertLinkSchema.safeParse({
      platform: "LINKEDIN",
      url: "https://linkedin.com/in/rahul",
      handle: "in/rahul",
      visible: true,
    });
    expect(result.success).toBe(true);
  });
});
