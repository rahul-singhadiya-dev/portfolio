import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthError } from "@/lib/auth-helpers";

const { getExportDataMock } = vi.hoisted(() => ({
  getExportDataMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("@/auth", () => ({ auth: {} }));
vi.mock("@/lib/data/uncached/export", () => ({
  getExportData: (...args: unknown[]) => getExportDataMock(...args),
}));

import { GET } from "./route";

describe("GET /api/admin/export", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 when unauthenticated", async () => {
    getExportDataMock.mockRejectedValue(
      new AuthError("UNAUTHENTICATED", "Sign in required."),
    );

    const res = await GET();
    expect(res.status).toBe(401);
  });

  it("returns 403 when non-owner", async () => {
    getExportDataMock.mockRejectedValue(
      new AuthError("FORBIDDEN", "Admin access required."),
    );

    const res = await GET();
    expect(res.status).toBe(403);
  });

  it("returns 200 JSON attachment even when content is empty", async () => {
    getExportDataMock.mockResolvedValue({
      exportedAt: "2026-11-26T00:00:00.000Z",
      profile: null,
      about: null,
      timeline: [],
      projects: [],
      skills: [],
      links: [],
    });

    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Disposition")).toMatch(
      /attachment; filename="rs-content-\d{4}-\d{2}-\d{2}\.json"/,
    );
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    const body = await res.json();
    expect(body.projects).toEqual([]);
  });

  it("returns 500 INTERNAL without leaking internal error details", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    getExportDataMock.mockRejectedValue(new Error("neon secret token leaked"));

    const res = await GET();
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body).toEqual({
      error: { code: "INTERNAL", message: "Couldn't create the export." },
    });
    expect(JSON.stringify(body)).not.toContain("secret");
    consoleSpy.mockRestore();
  });
});
