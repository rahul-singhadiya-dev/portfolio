import { apiError, jsonOk, parseBody } from "@/lib/api";
import { AuthError, requireAdminSession } from "@/lib/auth-helpers";
import {
  createSignedUploadParams,
  uploadSignRequestSchema,
} from "@/lib/cloudinary";

export async function POST(req: Request) {
  const requestId = crypto.randomUUID();

  try {
    await requireAdminSession();

    const parsed = await parseBody(req, uploadSignRequestSchema);
    if ("response" in parsed) {
      return parsed.response;
    }

    const signed = createSignedUploadParams(parsed.data);
    return jsonOk(signed, 200, { "x-request-id": requestId });
  } catch (err) {
    if (err instanceof AuthError) {
      return apiError(err.code, err.message, { "x-request-id": requestId });
    }

    console.error({
      route: "POST /api/upload/sign",
      requestId,
      err,
    });
    return apiError("INTERNAL", "Couldn't prepare upload.", {
      "x-request-id": requestId,
    });
  }
}
