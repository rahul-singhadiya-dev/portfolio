import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthError } from "@/lib/auth-helpers";

const {
  requireAdminSessionMock,
  revalidateContentTagsMock,
  purgeMock,
  deleteAssetMock,
  deleteAssetsMock,
  checkLiveUrlMock,
  verifyPasswordMock,
  hashPasswordMock,
  prismaMock,
} = vi.hoisted(() => ({
  requireAdminSessionMock: vi.fn(),
  revalidateContentTagsMock: vi.fn(),
  purgeMock: vi.fn(),
  deleteAssetMock: vi.fn(),
  deleteAssetsMock: vi.fn(),
  checkLiveUrlMock: vi.fn(),
  verifyPasswordMock: vi.fn(),
  hashPasswordMock: vi.fn(),
  prismaMock: {
    user: {
      findFirst: vi.fn(),
      update: vi.fn(),
    },
    account: {
      findFirst: vi.fn(),
      update: vi.fn(),
    },
    profile: {
      findUnique: vi.fn(),
      upsert: vi.fn(),
      update: vi.fn(),
    },
    about: {
      findUnique: vi.fn(),
      upsert: vi.fn(),
    },
    timelineItem: {
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
    project: {
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      count: vi.fn(),
    },
    projectCategory: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
    projectImage: {
      deleteMany: vi.fn(),
    },
    skill: {
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
    socialLink: {
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
    $transaction: vi.fn(),
  },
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
vi.mock("@/lib/cache-tags", () => ({
  CACHE_TAGS: {
    profile: "profile",
    about: "about",
    projects: "projects",
    skills: "skills",
    links: "links",
  },
  projectSlugTag: (slug: string) => `project:${slug}`,
  revalidateContentTags: (...args: unknown[]) =>
    revalidateContentTagsMock(...args),
}));
vi.mock("@/lib/purge", () => ({
  purgeExpiredSoftDeletes: (...args: unknown[]) => purgeMock(...args),
}));
vi.mock("@/lib/cloudinary", () => ({
  deleteCloudinaryAsset: (...args: unknown[]) => deleteAssetMock(...args),
  deleteCloudinaryAssets: (...args: unknown[]) => deleteAssetsMock(...args),
}));
vi.mock("@/lib/link-check", () => ({
  checkLiveUrl: (...args: unknown[]) => checkLiveUrlMock(...args),
}));
vi.mock("@/lib/prisma", () => ({
  prisma: prismaMock,
}));
vi.mock("better-auth/crypto", () => ({
  verifyPassword: (...args: unknown[]) => verifyPasswordMock(...args),
  hashPassword: (...args: unknown[]) => hashPasswordMock(...args),
}));

import {
  changeAdminEmail,
  changeAdminPassword,
  deleteProject,
  deleteProjectCategory,
  recheckLink,
  reorderItems,
  restoreItem,
  retryRevalidation,
  saveProfile,
  setPublishState,
  upsertProject,
  upsertProjectCategory,
  upsertSkill,
} from "./actions";

describe("admin actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    requireAdminSessionMock.mockResolvedValue({
      id: "admin-1",
      email: "rahul@rahulsinghadiya.dev",
      name: "Rahul",
      role: "ADMIN",
    });
    revalidateContentTagsMock.mockReturnValue({ ok: true, failedTags: [] });
    purgeMock.mockResolvedValue({});
    prismaMock.$transaction.mockImplementation(async (fn) => fn(prismaMock));
  });

  it("rejects unauthenticated callers", async () => {
    requireAdminSessionMock.mockRejectedValue(
      new AuthError("UNAUTHENTICATED", "Sign in required."),
    );

    const res = await saveProfile({
      name: "Rahul",
      role: "Developer",
      typingPhrases: [],
      availabilityEnabled: true,
    });

    expect(res).toEqual({
      ok: false,
      code: "UNAUTHENTICATED",
      message: "Sign in required.",
    });
  });

  it("validates input and returns fieldErrors on failure", async () => {
    const res = await saveProfile({
      name: "",
      role: "Developer",
      typingPhrases: [],
      availabilityEnabled: true,
    });

    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe("VALIDATION");
      expect(res.fieldErrors?.name).toBe("Enter a name.");
    }
  });

  it("rejects duplicate project slugs with 409 CONFLICT", async () => {
    prismaMock.project.findFirst.mockResolvedValueOnce({ id: "existing-id" });

    const res = await upsertProject({
      slug: "userscope",
      title: "UserScope",
      tagline: "Analytics",
      summary: "Details",
      category: "FULL_STACK",
      stack: ["Next.js"],
      featured: false,
      images: [],
    });

    expect(res).toEqual({
      ok: false,
      code: "CONFLICT",
      message: "That slug is taken. Try userscope-2.",
      fieldErrors: { slug: "That slug is taken. Try userscope-2." },
    });
  });

  it("rejects duplicate skill names", async () => {
    prismaMock.skill.findFirst.mockResolvedValueOnce({ id: "s1" });

    const res = await upsertSkill({ name: "TypeScript" });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe("CONFLICT");
      expect(res.fieldErrors?.name).toBe("That skill is already on the list.");
    }
  });

  it("soft-deletes and restores a project and revalidates tags", async () => {
    prismaMock.project.update.mockResolvedValueOnce({
      id: "p1",
      slug: "userscope",
      deletedAt: new Date(),
    });
    const delRes = await deleteProject({ id: "p1" });
    expect(delRes.ok).toBe(true);
    expect(revalidateContentTagsMock).toHaveBeenCalledWith([
      "projects",
      "project:userscope",
    ]);

    prismaMock.project.update.mockResolvedValueOnce({
      id: "p1",
      slug: "userscope",
      deletedAt: null,
    });
    const restoreRes = await restoreItem({ entity: "project", id: "p1" });
    expect(restoreRes.ok).toBe(true);
  });

  it("never leaks internal Prisma error details on unexpected failure", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    prismaMock.profile.findUnique.mockRejectedValue(
      new Error("P2002 internal connection string secret"),
    );

    const res = await saveProfile({
      name: "Rahul",
      role: "Developer",
      typingPhrases: [],
      availabilityEnabled: true,
    });

    expect(res).toEqual({
      ok: false,
      code: "INTERNAL",
      message: "Couldn't save. Check your connection and try again.",
    });
    expect(JSON.stringify(res)).not.toContain("secret");
    consoleSpy.mockRestore();
  });

  it("reorders items inside a transaction and revalidates tags", async () => {
    prismaMock.$transaction.mockResolvedValueOnce([{}, {}]);
    prismaMock.skill.update.mockResolvedValue({});

    const res = await reorderItems({ entity: "skill", ids: ["s2", "s1"] });
    expect(res).toEqual({
      ok: true,
      data: { count: 2 },
      revalidationFailed: false,
    });
    expect(revalidateContentTagsMock).toHaveBeenCalledWith(["skills"]);
  });

  it("toggles project publish state and revalidates project tags", async () => {
    prismaMock.project.update.mockResolvedValueOnce({
      id: "p1",
      slug: "userscope",
      status: "DRAFT",
    });

    const res = await setPublishState({
      entity: "project",
      id: "p1",
      published: false,
    });
    expect(res.ok).toBe(true);
    expect(revalidateContentTagsMock).toHaveBeenCalledWith([
      "projects",
      "project:userscope",
    ]);
  });

  it("rechecks a project liveUrl and saves proof status", async () => {
    prismaMock.project.findFirst.mockResolvedValueOnce({
      id: "p1",
      slug: "userscope",
      liveUrl: "https://userscope.example.com",
    });
    checkLiveUrlMock.mockResolvedValueOnce({
      status: "LIVE",
      httpStatus: 200,
      checkedAt: new Date("2026-11-26T00:00:00Z"),
    });
    prismaMock.project.update.mockResolvedValueOnce({
      id: "p1",
      proofStatus: "LIVE",
      proofCheckedAt: new Date("2026-11-26T00:00:00Z"),
      proofHttpStatus: 200,
    });

    const res = await recheckLink({ projectId: "p1" });
    expect(res.ok).toBe(true);
    expect(revalidateContentTagsMock).toHaveBeenCalledWith([
      "projects",
      "project:userscope",
    ]);
  });

  it("retries revalidation and returns error if cache refresh still fails", async () => {
    revalidateContentTagsMock.mockReturnValueOnce({
      ok: false,
      failedTags: ["projects"],
    });

    const failRes = await retryRevalidation({ scope: "projects" });
    expect(failRes).toEqual({
      ok: false,
      code: "INTERNAL",
      message: "Couldn't refresh the live site. Try again.",
    });

    revalidateContentTagsMock.mockReturnValueOnce({
      ok: true,
      failedTags: [],
    });
    const okRes = await retryRevalidation({
      scope: "projects",
      slug: "userscope",
    });
    expect(okRes).toEqual({ ok: true, data: { refreshed: true } });
  });

  it("rejects email change when current password is wrong", async () => {
    prismaMock.account.findFirst.mockResolvedValueOnce({
      id: "acc-1",
      password: "hashed-password",
    });
    verifyPasswordMock.mockResolvedValueOnce(false);

    const res = await changeAdminEmail({
      newEmail: "new@rahulsinghadiya.dev",
      currentPassword: "wrong-password",
    });

    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe("VALIDATION");
      expect(res.fieldErrors?.currentPassword).toBeTruthy();
    }
    expect(prismaMock.user.update).not.toHaveBeenCalled();
  });

  it("rejects email change when target email belongs to another account", async () => {
    prismaMock.account.findFirst.mockResolvedValueOnce({
      id: "acc-1",
      password: "hashed-password",
    });
    verifyPasswordMock.mockResolvedValueOnce(true);
    prismaMock.user.findFirst.mockResolvedValueOnce({ id: "other-user" });

    const res = await changeAdminEmail({
      newEmail: "taken@rahulsinghadiya.dev",
      currentPassword: "correct-password",
    });

    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe("CONFLICT");
      expect(res.fieldErrors?.newEmail).toBeTruthy();
    }
    expect(prismaMock.user.update).not.toHaveBeenCalled();
  });

  it("updates admin email when current password and target email are valid", async () => {
    prismaMock.account.findFirst.mockResolvedValueOnce({
      id: "acc-1",
      password: "hashed-password",
    });
    verifyPasswordMock.mockResolvedValueOnce(true);
    prismaMock.user.findFirst.mockResolvedValueOnce(null);
    prismaMock.user.update.mockResolvedValueOnce({
      email: "new@rahulsinghadiya.dev",
    });

    const res = await changeAdminEmail({
      newEmail: "New@RahulSinghadiya.dev",
      currentPassword: "correct-password",
    });

    expect(res).toEqual({
      ok: true,
      data: { email: "new@rahulsinghadiya.dev" },
    });
    expect(prismaMock.user.update).toHaveBeenCalledWith({
      where: { id: "admin-1" },
      data: { email: "new@rahulsinghadiya.dev" },
      select: { email: true },
    });
  });

  it("rejects password change when current password is wrong", async () => {
    prismaMock.account.findFirst.mockResolvedValueOnce({
      id: "acc-1",
      password: "hashed-password",
    });
    verifyPasswordMock.mockResolvedValueOnce(false);

    const res = await changeAdminPassword({
      currentPassword: "wrong-password",
      newPassword: "new-secure-password",
    });

    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe("VALIDATION");
      expect(res.fieldErrors?.currentPassword).toBeTruthy();
    }
    expect(prismaMock.account.update).not.toHaveBeenCalled();
  });

  it("updates admin password when current password and new password are valid", async () => {
    prismaMock.account.findFirst.mockResolvedValueOnce({
      id: "acc-1",
      password: "old-hashed-password",
    });
    verifyPasswordMock.mockResolvedValueOnce(true);
    hashPasswordMock.mockResolvedValueOnce("new-hashed-password");
    prismaMock.account.update.mockResolvedValueOnce({ id: "acc-1" });

    const res = await changeAdminPassword({
      currentPassword: "old-password",
      newPassword: "new-secure-password",
    });

    expect(res).toEqual({ ok: true, data: { updated: true } });
    expect(hashPasswordMock).toHaveBeenCalledWith("new-secure-password");
    expect(prismaMock.account.update).toHaveBeenCalledWith({
      where: { id: "acc-1" },
      data: { password: "new-hashed-password" },
    });
  });

  it("creates a new project filter category and rejects duplicates", async () => {
    prismaMock.projectCategory.findFirst.mockResolvedValueOnce(null);
    prismaMock.projectCategory.findFirst.mockResolvedValueOnce({ sortOrder: 3 });
    prismaMock.projectCategory.create.mockResolvedValueOnce({
      id: "cat-ai",
      slug: "AI_ML",
      label: "AI / ML",
      sortOrder: 4,
    });

    const created = await upsertProjectCategory({ label: "AI / ML" });
    expect(created).toEqual({
      ok: true,
      revalidationFailed: false,
      data: {
        id: "cat-ai",
        slug: "AI_ML",
        label: "AI / ML",
        sortOrder: 4,
      },
    });

    prismaMock.projectCategory.findFirst.mockResolvedValueOnce({ id: "cat-ai" });
    const dup = await upsertProjectCategory({ label: "AI / ML" });
    expect(dup.ok).toBe(false);
    if (!dup.ok) {
      expect(dup.code).toBe("CONFLICT");
      expect(dup.fieldErrors?.label).toBeTruthy();
    }
  });

  it("blocks deleting a project filter category still in use and deletes unused ones", async () => {
    prismaMock.projectCategory.findUnique.mockResolvedValueOnce({
      id: "cat-ai",
      slug: "AI_ML",
    });
    prismaMock.project.count.mockResolvedValueOnce(2);

    const blocked = await deleteProjectCategory({ id: "cat-ai" });
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) {
      expect(blocked.code).toBe("CONFLICT");
    }
    expect(prismaMock.projectCategory.delete).not.toHaveBeenCalled();

    prismaMock.projectCategory.findUnique.mockResolvedValueOnce({
      id: "cat-ai",
      slug: "AI_ML",
    });
    prismaMock.project.count.mockResolvedValueOnce(0);
    prismaMock.projectCategory.delete.mockResolvedValueOnce({ id: "cat-ai" });

    const deleted = await deleteProjectCategory({ id: "cat-ai" });
    expect(deleted).toEqual({
      ok: true,
      revalidationFailed: false,
      data: { id: "cat-ai" },
    });
  });
});
