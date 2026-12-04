import { beforeEach, describe, expect, it, vi } from "vitest";
import { LinkProofStatus } from "@prisma/client";

const { findManyMock, updateMock, checkLiveUrlMock, revalidateMock } =
  vi.hoisted(() => ({
    findManyMock: vi.fn(),
    updateMock: vi.fn(),
    checkLiveUrlMock: vi.fn(),
    revalidateMock: vi.fn(),
  }));

vi.mock("server-only", () => ({}));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    project: {
      findMany: (...args: unknown[]) => findManyMock(...args),
      update: (...args: unknown[]) => updateMock(...args),
    },
  },
}));
vi.mock("@/lib/link-check", () => ({
  checkLiveUrl: (...args: unknown[]) => checkLiveUrlMock(...args),
}));
vi.mock("@/lib/cache-tags", () => ({
  CACHE_TAGS: { projects: "projects" },
  projectSlugTag: (slug: string) => `project:${slug}`,
  revalidateContentTags: (...args: unknown[]) => revalidateMock(...args),
}));

import { GET } from "./route";

describe("GET /api/cron/link-check", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.CRON_SECRET = "cron-secret-123";
    revalidateMock.mockReturnValue({ ok: true, failedTags: [] });
  });

  it("returns 401 when bearer token is missing or invalid", async () => {
    const req = new Request("http://localhost/api/cron/link-check", {
      headers: { authorization: "Bearer wrong" },
    });

    const res = await GET(req);
    expect(res.status).toBe(401);
  });

  it("checks published projects with liveUrl and updates proof status", async () => {
    findManyMock.mockResolvedValue([
      { id: "p1", slug: "userscope", liveUrl: "https://userscope.example.com" },
    ]);
    checkLiveUrlMock.mockResolvedValue({
      status: LinkProofStatus.LIVE,
      httpStatus: 200,
      checkedAt: new Date("2026-11-26T03:00:00.000Z"),
    });
    updateMock.mockResolvedValue({});

    const req = new Request("http://localhost/api/cron/link-check", {
      headers: { authorization: "Bearer cron-secret-123" },
    });

    const res = await GET(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.checked).toBe(1);
    expect(body.results[0].status).toBe(LinkProofStatus.LIVE);
    expect(revalidateMock).toHaveBeenCalledWith([
      "projects",
      "project:userscope",
    ]);
  });

  it("returns 500 INTERNAL without leaking error details on DB failure", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    findManyMock.mockRejectedValue(new Error("db secret connection error"));

    const req = new Request("http://localhost/api/cron/link-check", {
      headers: { authorization: "Bearer cron-secret-123" },
    });

    const res = await GET(req);
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body).toEqual({
      error: { code: "INTERNAL", message: "Link check failed." },
    });
    expect(JSON.stringify(body)).not.toContain("secret");
    consoleSpy.mockRestore();
  });
});
