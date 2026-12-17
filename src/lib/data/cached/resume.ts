import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { prisma } from "@/lib/prisma";

export async function getResumeUrl(): Promise<string | null> {
  "use cache";
  cacheLife("days");
  cacheTag(CACHE_TAGS.profile);

  const profile = await prisma.profile.findUnique({
    where: { id: "singleton" },
    select: { resumeUrl: true },
  });

  return profile?.resumeUrl ?? null;
}
