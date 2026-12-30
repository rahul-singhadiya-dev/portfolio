import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/constants/cache-tags";
import { prisma } from "@/lib/db/client";

export async function listPublicCertificates() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.about);

  return prisma.certificate.findMany({
    orderBy: [{ sortOrder: "asc" }, { issuedOn: "desc" }, { id: "asc" }],
    select: {
      id: true,
      title: true,
      issuer: true,
      issuedOn: true,
      credentialUrl: true,
      imageUrl: true,
      sortOrder: true,
    },
  });
}
