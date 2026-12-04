import { beforeEach, describe, expect, it, vi } from "vitest";

const revalidateTagMock = vi.fn();

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({
  revalidateTag: (...args: unknown[]) => revalidateTagMock(...args),
}));

import { CACHE_TAGS, projectSlugTag, revalidateContentTags } from "./cache-tags";

describe("cache-tags", () => {
  beforeEach(() => {
    revalidateTagMock.mockReset();
  });

  it("formats per-slug project tags", () => {
    expect(projectSlugTag("userscope")).toBe("project:userscope");
  });

  it("deduplicates and revalidates all tags", () => {
    const result = revalidateContentTags([
      CACHE_TAGS.projects,
      CACHE_TAGS.projects,
      projectSlugTag("userscope"),
    ]);

    expect(result).toEqual({ ok: true, failedTags: [] });
    expect(revalidateTagMock).toHaveBeenCalledTimes(2);
  });

  it("reports failed tags without throwing", () => {
    revalidateTagMock.mockImplementationOnce(() => {
      throw new Error("cache backend down");
    });

    const result = revalidateContentTags([CACHE_TAGS.profile]);
    expect(result).toEqual({ ok: false, failedTags: ["profile"] });
  });
});
