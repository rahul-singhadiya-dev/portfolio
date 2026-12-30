import "server-only";
import { LIMITS } from "@/constants/limits";
import { AppError } from "@/lib/api/response";
import { consumeRateLimit } from "@/lib/security/rate-limit";

export async function enforceSignInRateLimit(ipAddress: string): Promise<void> {
  const result = await consumeRateLimit({
    action: "action:sign-in-user",
    identifier: ipAddress,
    maxRequests: LIMITS.signInRateLimitMax,
    windowSeconds: LIMITS.signInRateLimitWindowSeconds,
  });

  if (!result.allowed) {
    throw new AppError(
      429,
      "RATE_LIMITED",
      "Too many tries. Wait 15 minutes.",
      undefined,
      { "Retry-After": String(result.retryAfterSeconds) },
    );
  }
}
