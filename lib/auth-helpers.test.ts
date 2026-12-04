import { beforeEach, describe, expect, it, vi } from "vitest";

const getSessionMock = vi.fn();

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers()),
}));
vi.mock("@/auth", () => ({
  auth: {
    api: {
      getSession: (...args: unknown[]) => getSessionMock(...args),
    },
  },
}));

import {
  AuthError,
  getAdminSessionResult,
  isAllowlistedOwner,
  requireAdminSession,
} from "./auth-helpers";

describe("isAllowlistedOwner", () => {
  beforeEach(() => {
    process.env.ADMIN_EMAIL = "rahul@rahulsinghadiya.dev";
    process.env.ADMIN_GITHUB_ID = "123456";
  });

  it("matches ADMIN_EMAIL case-insensitively", () => {
    expect(isAllowlistedOwner({ email: "RAHUL@rahulsinghadiya.dev" })).toBe(true);
  });

  it("matches ADMIN_GITHUB_ID", () => {
    expect(isAllowlistedOwner({ githubAccountId: "123456" })).toBe(true);
  });

  it("rejects non-allowlisted users", () => {
    expect(
      isAllowlistedOwner({ email: "stranger@example.com", githubAccountId: "999" }),
    ).toBe(false);
  });
});

describe("getAdminSessionResult & requireAdminSession", () => {
  beforeEach(() => {
    getSessionMock.mockReset();
  });

  it("returns unauthenticated when no session exists", async () => {
    getSessionMock.mockResolvedValue(null);
    await expect(getAdminSessionResult()).resolves.toEqual({
      status: "unauthenticated",
    });
    await expect(requireAdminSession()).rejects.toMatchObject({
      code: "UNAUTHENTICATED",
    });
  });

  it("returns forbidden when user lacks ADMIN role", async () => {
    getSessionMock.mockResolvedValue({
      user: { id: "u1", email: "other@example.com", name: "Other", role: null },
    });
    await expect(getAdminSessionResult()).resolves.toEqual({
      status: "forbidden",
      user: { id: "u1", email: "other@example.com", name: "Other" },
    });
    await expect(requireAdminSession()).rejects.toBeInstanceOf(AuthError);
  });

  it("returns authenticated admin user when role is ADMIN", async () => {
    getSessionMock.mockResolvedValue({
      user: {
        id: "admin-1",
        email: "rahul@rahulsinghadiya.dev",
        name: "Rahul",
        role: "ADMIN",
      },
    });
    const user = await requireAdminSession();
    expect(user).toEqual({
      id: "admin-1",
      email: "rahul@rahulsinghadiya.dev",
      name: "Rahul",
      role: "ADMIN",
    });
  });
});
