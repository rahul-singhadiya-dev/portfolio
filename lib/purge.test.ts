import { beforeEach, describe, expect, it, vi } from "vitest";

const findManyMock = vi.fn();
const projectDeleteManyMock = vi.fn();
const timelineDeleteManyMock = vi.fn();
const skillDeleteManyMock = vi.fn();
const linkDeleteManyMock = vi.fn();
const transactionMock = vi.fn();
const deleteAssetsMock = vi.fn();

vi.mock("server-only", () => ({}));
vi.mock("@/lib/cloudinary", () => ({
  deleteCloudinaryAssets: (...args: unknown[]) => deleteAssetsMock(...args),
}));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    project: {
      findMany: (...args: unknown[]) => findManyMock(...args),
      deleteMany: (...args: unknown[]) => projectDeleteManyMock(...args),
    },
    timelineItem: {
      deleteMany: (...args: unknown[]) => timelineDeleteManyMock(...args),
    },
    skill: {
      deleteMany: (...args: unknown[]) => skillDeleteManyMock(...args),
    },
    socialLink: {
      deleteMany: (...args: unknown[]) => linkDeleteManyMock(...args),
    },
    $transaction: (...args: unknown[]) => transactionMock(...args),
  },
}));

import { getPurgeCutoff, purgeExpiredSoftDeletes } from "./purge";

describe("purge", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    projectDeleteManyMock.mockResolvedValue({ count: 1 });
    timelineDeleteManyMock.mockResolvedValue({ count: 2 });
    skillDeleteManyMock.mockResolvedValue({ count: 0 });
    linkDeleteManyMock.mockResolvedValue({ count: 1 });
    transactionMock.mockImplementation(async (ops: Promise<unknown>[]) =>
      Promise.all(ops),
    );
  });

  it("computes a 24-hour cutoff", () => {
    const now = new Date("2026-11-26T12:00:00.000Z");
    expect(getPurgeCutoff(now).toISOString()).toBe("2026-11-25T12:00:00.000Z");
  });

  it("deletes Cloudinary assets for expired projects and purges all expired rows", async () => {
    findManyMock.mockResolvedValue([
      { id: "p1", images: [{ publicId: "rs/projects/a" }] },
    ]);

    const result = await purgeExpiredSoftDeletes(
      new Date("2026-11-26T12:00:00.000Z"),
    );

    expect(deleteAssetsMock).toHaveBeenCalledWith([
      { publicId: "rs/projects/a", resourceType: "image" },
    ]);
    expect(result).toEqual({
      purgedProjects: 1,
      purgedTimelineItems: 2,
      purgedSkills: 0,
      purgedLinks: 1,
    });
  });
});
