import "server-only";
import { prisma } from "@/lib/db/client";
import { mapDbError } from "@/lib/db/errors";
import type { UpdateSiteContentInput } from "@/lib/schemas/content/site-content";

export async function updateSiteContent(input: UpdateSiteContentInput) {
  await prisma
    .$transaction(
      input.entries.map((entry) =>
        prisma.siteContent.upsert({
          where: { key: entry.key },
          update: { value: entry.value },
          create: { key: entry.key, value: entry.value },
          select: { id: true },
        }),
      ),
    )
    .catch(mapDbError);

  return { updatedCount: input.entries.length };
}
