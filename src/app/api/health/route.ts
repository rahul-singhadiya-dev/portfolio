import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { AppError, apiError, apiOk } from "@/lib/api/response";
import { prisma } from "@/lib/db/client";
import { logger } from "@/lib/logging/logger";

const HEALTH_CHECK_TIMEOUT_MS = 5000;

async function pingDatabaseWithTimeout(): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error("Database health check timed out."));
    }, HEALTH_CHECK_TIMEOUT_MS);
  });

  try {
    await Promise.race([prisma.$queryRaw`SELECT 1`, timeoutPromise]);
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}

export async function GET(): Promise<Response> {
  await connection();
  const requestId = crypto.randomUUID();
  try {
    await pingDatabaseWithTimeout();
    return apiOk(
      { status: "ok" },
      {
        requestId,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch (err: unknown) {
    unstable_rethrow(err);
    logger.error("Health check database ping failed", {
      requestId,
      route: "GET /api/health",
      code: "UNAVAILABLE",
      err,
    });
    return apiError(
      new AppError(503, "UNAVAILABLE", "Service unavailable."),
      requestId,
      "GET /api/health",
    );
  }
}
