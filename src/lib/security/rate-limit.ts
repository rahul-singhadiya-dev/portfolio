import "server-only";
import { AppError } from "@/lib/api/response";
import { prisma } from "@/lib/db/client";
import { logger } from "@/lib/logging/logger";
import { extractClientIp, hashRateLimitIdentifier } from "@/utils/security/rate-limit";

export type RateLimitOptions = {
  action: string;
  identifier: string;
  maxRequests: number;
  windowSeconds: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

type RateLimitRow = {
  count: number;
  windowStartedAt: Date;
};

export async function consumeRateLimit(
  options: RateLimitOptions,
): Promise<RateLimitResult> {
  const hashed = hashRateLimitIdentifier(options.identifier);
  const key = `${options.action}:${hashed}`;
  const now = new Date();
  const windowMs = options.windowSeconds * 1000;
  const windowCutoff = new Date(now.getTime() - windowMs);
  const newId = crypto.randomUUID();

  // Atomic upsert prevents parallel requests from resetting or bypassing the counter.
  const rows = await prisma.$queryRaw<RateLimitRow[]>`
    INSERT INTO "RateLimit" ("id", "key", "count", "windowStartedAt")
    VALUES (${newId}, ${key}, 1, ${now})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE
        WHEN "RateLimit"."windowStartedAt" <= ${windowCutoff} THEN 1
        ELSE "RateLimit"."count" + 1
      END,
      "windowStartedAt" = CASE
        WHEN "RateLimit"."windowStartedAt" <= ${windowCutoff} THEN ${now}
        ELSE "RateLimit"."windowStartedAt"
      END
    RETURNING "count", "windowStartedAt"
  `;

  const row = rows[0];
  if (!row) {
    throw new AppError(500, "INTERNAL", "Unable to check rate limit.");
  }

  if (row.count > options.maxRequests) {
    const elapsedMs = now.getTime() - new Date(row.windowStartedAt).getTime();
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - elapsedMs) / 1000));
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  return {
    allowed: true,
    remaining: Math.max(0, options.maxRequests - row.count),
    retryAfterSeconds: 0,
  };
}

export async function enforceRateLimitByIp(
  req: Request,
  options: Omit<RateLimitOptions, "identifier">,
  requestId?: string,
): Promise<void> {
  const result = await consumeRateLimit({
    ...options,
    identifier: extractClientIp(req),
  });

  if (!result.allowed) {
    logger.warn("Rate limit exceeded", {
      requestId,
      route: options.action,
      code: "RATE_LIMITED",
      meta: { retryAfterSeconds: result.retryAfterSeconds },
    });
    throw new AppError(
      429,
      "RATE_LIMITED",
      "Too many requests. Try again shortly.",
      undefined,
      { "Retry-After": String(result.retryAfterSeconds) },
    );
  }
}
