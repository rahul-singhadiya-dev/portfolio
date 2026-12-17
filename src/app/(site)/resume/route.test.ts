import { beforeEach, describe, expect, it, vi } from "vitest";

const getResumeUrlMock = vi.fn();
const notFoundMock = vi.fn(() => {
  throw new Error("NEXT_NOT_FOUND");
});

vi.mock("server-only", () => ({}));
vi.mock("next/server", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next/server")>();
  return {
    ...actual,
    connection: vi.fn().mockResolvedValue(undefined),
  };
});
vi.mock("next/navigation", () => ({
  notFound: () => notFoundMock(),
}));
vi.mock("@/lib/data/cached/resume", () => ({
  getResumeUrl: (...args: unknown[]) => getResumeUrlMock(...args),
}));

import { GET } from "./route";

describe("GET /resume", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls notFound() when no resume is uploaded", async () => {
    getResumeUrlMock.mockResolvedValue(null);
    await expect(GET()).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFoundMock).toHaveBeenCalledTimes(1);
  });

  it("returns 307 redirect with noindex header when resume exists", async () => {
    getResumeUrlMock.mockResolvedValue(
      "https://res.cloudinary.com/demo/raw/upload/resume.pdf",
    );

    const res = await GET();
    expect(res.status).toBe(307);
    expect(res.headers.get("X-Robots-Tag")).toBe("noindex");
    expect(res.headers.get("location")).toContain(
      "https://res.cloudinary.com/demo/raw/upload/resume.pdf",
    );
  });
});
