import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { LIMITS } from "@/constants/limits";
import { parseBody } from "@/lib/api/parse";
import { apiError, apiOk } from "@/lib/api/response";
import { requireAdminApi } from "@/lib/auth/require-admin";
import { uploadSignatureRequestSchema } from "@/lib/schemas/uploads/upload-signature";
import { enforceRateLimitByIp } from "@/lib/security/rate-limit";
import { createUploadSignature } from "@/services/uploads/uploads.service";

export async function POST(req: Request): Promise<Response> {
  await connection();
  const requestId = crypto.randomUUID();
  try {
    await enforceRateLimitByIp(
      req,
      {
        action: "POST /api/uploads/signature",
        maxRequests: LIMITS.uploadSignatureRateLimitMax,
        windowSeconds: LIMITS.uploadSignatureRateLimitWindowSeconds,
      },
      requestId,
    );
    const input = await parseBody(req, uploadSignatureRequestSchema);
    await requireAdminApi();
    const signature = createUploadSignature(input);
    return apiOk(signature, {
      requestId,
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (err: unknown) {
    unstable_rethrow(err);
    return apiError(err, requestId, "POST /api/uploads/signature");
  }
}
