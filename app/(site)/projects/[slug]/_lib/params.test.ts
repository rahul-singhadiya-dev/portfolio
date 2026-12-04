import { describe, expect, it, vi } from "vitest";

const notFoundMock = vi.fn(() => {
  throw new Error("NEXT_NOT_FOUND");
});

vi.mock("next/navigation", () => ({
  notFound: () => notFoundMock(),
}));

import { parseProjectParams, safeParseProjectSlug } from "./params";

describe("project slug params", () => {
  it("accepts valid kebab-case slugs", async () => {
    expect(safeParseProjectSlug("userscope-v2")).toBe("userscope-v2");
    await expect(
      parseProjectParams(Promise.resolve({ slug: "userscope" })),
    ).resolves.toEqual({ slug: "userscope" });
  });

  it("rejects uppercase, spaces, or overlong slugs", async () => {
    expect(safeParseProjectSlug("Bad_Slug")).toBeNull();
    expect(safeParseProjectSlug("a".repeat(81))).toBeNull();
    await expect(
      parseProjectParams(Promise.resolve({ slug: "Bad Slug" })),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
