import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthError } from "@/lib/auth-helpers";

const { requireAdminSessionMock } = vi.hoisted(() => ({
  requireAdminSessionMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("@/auth", () => ({ auth: {} }));
vi.mock("@/lib/auth-helpers", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth-helpers")>();
  return {
    ...actual,
    requireAdminSession: (...args: unknown[]) => requireAdminSessionMock(...args),
  };
});

import { POST } from "./route";

describe("POST /api/upload/sign", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.CLOUDINARY_CLOUD_NAME = "demo";
    process.env.CLOUDINARY_API_KEY = "key123";
    process.env.CLOUDINARY_API_SECRET = "secret456";
    requireAdminSessionMock.mockResolvedValue({
      id: "admin-1",
      email: "rahul@rahulsinghadiya.dev",
      name: "Rahul",
      role: "ADMIN",
    });
  });

  it("returns 401 when unauthenticated", async () => {
    requireAdminSessionMock.mockRejectedValue(
      new AuthError("UNAUTHENTICATED", "Sign in required."),
    );

    const req = new Request("http://localhost/api/upload/sign", {
      method: "POST",
      body: JSON.stringify({
        kind: "avatar",
        mimeType: "image/png",
        sizeBytes: 1024,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({
      error: { code: "UNAUTHENTICATED", message: "Sign in required." },
    });
  });

  it("returns 403 when signed in as non-owner", async () => {
    requireAdminSessionMock.mockRejectedValue(
      new AuthError("FORBIDDEN", "Admin access required."),
    );

    const req = new Request("http://localhost/api/upload/sign", {
      method: "POST",
      body: JSON.stringify({
        kind: "avatar",
        mimeType: "image/png",
        sizeBytes: 1024,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(403);
  });

  it("returns 400 VALIDATION for oversized files", async () => {
    const req = new Request("http://localhost/api/upload/sign", {
      method: "POST",
      body: JSON.stringify({
        kind: "resume",
        mimeType: "application/pdf",
        sizeBytes: 6 * 1024 * 1024,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error.code).toBe("VALIDATION");
  });

  it("returns 200 with signed Cloudinary params for valid admin request", async () => {
    const req = new Request("http://localhost/api/upload/sign", {
      method: "POST",
      body: JSON.stringify({
        kind: "project",
        mimeType: "image/webp",
        sizeBytes: 250_000,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.cloudName).toBe("demo");
    expect(body.folder).toBe("rs-portfolio/projects");
    expect(body.signature).toBeTruthy();
  });

  it("returns 500 INTERNAL without leaking env/secret errors", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    delete process.env.CLOUDINARY_API_SECRET;

    const req = new Request("http://localhost/api/upload/sign", {
      method: "POST",
      body: JSON.stringify({
        kind: "avatar",
        mimeType: "image/jpeg",
        sizeBytes: 1024,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body).toEqual({
      error: { code: "INTERNAL", message: "Couldn't prepare upload." },
    });
    expect(JSON.stringify(body)).not.toContain("CLOUDINARY");
    consoleSpy.mockRestore();
  });
});
