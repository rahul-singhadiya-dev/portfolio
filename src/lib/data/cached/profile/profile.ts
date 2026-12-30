import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function getPublicProfile() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.profile);

  return prisma.profile.findFirst({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      fullName: true,
      photoUrl: true,
      location: true,
      email: true,
      pronouns: true,
      description: true,
      cyclingPhrases: true,
      availability: true,
      availabilityLabel: true,
      updatedAt: true,
    },
  });
}
