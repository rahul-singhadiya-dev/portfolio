import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";
import { toPublicTimelineProject } from "@/utils/about/timeline";

export async function listPublicTimelineEntries() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.about, CACHE_TAGS.projects);

  const rows = await prisma.timelineEntry.findMany({
    orderBy: [{ happenedOn: "desc" }, { sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      title: true,
      description: true,
      happenedOn: true,
      linkUrl: true,
      sortOrder: true,
      project: {
        select: {
          slug: true,
          title: true,
          isPublished: true,
        },
      },
    },
  });

  return rows.map((row) => ({
    ...row,
    project: toPublicTimelineProject(row.project),
  }));
}
