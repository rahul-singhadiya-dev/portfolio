import { PublishStatus } from "@prisma/client";
import { apiError, jsonOk } from "@/lib/api";
import {
  CACHE_TAGS,
  projectSlugTag,
  revalidateContentTags,
} from "@/lib/cache-tags";
import { checkLiveUrl } from "@/lib/link-check";
import { prisma } from "@/lib/prisma";

function isAuthorizedCron(req: Request): boolean | null {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return null;

  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return false;

  const token = authHeader.slice("Bearer ".length).trim();
  return token.length > 0 && token === secret;
}

export async function GET(req: Request) {
  const requestId = crypto.randomUUID();
  const authCheck = isAuthorizedCron(req);

  if (authCheck === null) {
    console.error({
      route: "GET /api/cron/link-check",
      requestId,
      err: "CRON_SECRET missing",
    });
    return apiError("INTERNAL", "Cron job is not configured.", {
      "x-request-id": requestId,
    });
  }

  if (!authCheck) {
    return apiError("UNAUTHENTICATED", "Invalid cron secret.", {
      "x-request-id": requestId,
    });
  }

  try {
    const projects = await prisma.project.findMany({
      where: {
        status: PublishStatus.PUBLISHED,
        deletedAt: null,
        liveUrl: { not: null },
      },
      select: {
        id: true,
        slug: true,
        liveUrl: true,
      },
    });

    const tags: string[] = [CACHE_TAGS.projects];
    const results: Array<{ id: string; slug: string; status: string }> = [];

    for (const project of projects) {
      if (!project.liveUrl) continue;

      const check = await checkLiveUrl(project.liveUrl);
      await prisma.project.update({
        where: { id: project.id },
        data: {
          proofStatus: check.status,
          proofCheckedAt: check.checkedAt,
          proofHttpStatus: check.httpStatus,
        },
      });

      tags.push(projectSlugTag(project.slug));
      results.push({ id: project.id, slug: project.slug, status: check.status });
    }

    if (projects.length > 0) {
      revalidateContentTags(tags);
    }

    return jsonOk(
      { checked: results.length, results },
      200,
      { "x-request-id": requestId },
    );
  } catch (err) {
    console.error({
      route: "GET /api/cron/link-check",
      requestId,
      err,
    });
    return apiError("INTERNAL", "Link check failed.", {
      "x-request-id": requestId,
    });
  }
}
