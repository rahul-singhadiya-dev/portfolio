import { unstable_rethrow } from "next/navigation";
import { NextResponse, connection } from "next/server";
import { LIMITS } from "@/constants/limits";
import { apiError } from "@/lib/api/response";
import { enforceRateLimitByIp } from "@/lib/security/rate-limit";
import { getResumeDownload } from "@/services/links/links.service";

export async function GET(req: Request): Promise<Response> {
  await connection();
  const requestId = crypto.randomUUID();
  try {
    await enforceRateLimitByIp(
      req,
      {
        action: "GET /api/resume",
        maxRequests: LIMITS.resumeRateLimitMax,
        windowSeconds: LIMITS.resumeRateLimitWindowSeconds,
      },
      requestId,
    );

    const { downloadUrl } = await getResumeDownload();
    const response = NextResponse.redirect(downloadUrl, { status: 302 });
    response.headers.set("x-request-id", requestId);
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (err: unknown) {
    unstable_rethrow(err);
    return apiError(err, requestId, "GET /api/resume");
  }
}
