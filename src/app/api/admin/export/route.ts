import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import { AuthError } from "@/lib/auth-helpers";
import { getExportData } from "@/lib/data/uncached/export";

export async function GET() {
  const requestId = crypto.randomUUID();

  try {
    const payload = await getExportData();
    const dateStamp = new Date().toISOString().slice(0, 10);

    return new NextResponse(JSON.stringify(payload, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="rs-content-${dateStamp}.json"`,
        "Cache-Control": "no-store",
        "x-request-id": requestId,
      },
    });
  } catch (err) {
    if (
      typeof err === "object" &&
      err !== null &&
      "digest" in err &&
      err.digest === "HANGING_PROMISE_REJECTION"
    ) {
      throw err;
    }

    if (err instanceof AuthError) {
      return apiError(err.code, err.message, { "x-request-id": requestId });
    }

    console.error({
      route: "GET /api/admin/export",
      requestId,
      err,
    });
    return apiError("INTERNAL", "Couldn't create the export.", {
      "x-request-id": requestId,
    });
  }
}
