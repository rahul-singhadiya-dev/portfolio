import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function listPublicSocialLinks() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.socialLinks);

  return prisma.socialLink.findMany({
    where: { isVisible: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      platform: true,
      label: true,
      url: true,
      sortOrder: true,
    },
  });
}
