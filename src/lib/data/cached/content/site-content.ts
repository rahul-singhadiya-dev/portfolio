import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";
import {
  mergeSiteContentWithDefaults,
  type ResolvedSiteContent,
} from "@/utils/content/site-content";

export async function getPublicSiteContent(): Promise<ResolvedSiteContent> {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.siteContent);

  const rows = await prisma.siteContent.findMany({
    select: {
      key: true,
      value: true,
    },
  });

  return mergeSiteContentWithDefaults(rows);
}
