import "server-only";
import { unstable_rethrow } from "next/navigation";
import { AppError } from "@/lib/api/response";
import { logger } from "@/lib/logging/logger";
import type { ActionResult } from "@/types/action.types";

export function toActionError(
  err: unknown,
  route: string,
): Extract<ActionResult<never>, { ok: false }> {
  unstable_rethrow(err);

  if (err instanceof AppError) {
    return {
      ok: false,
      error: {
        code: err.code,
        message: err.message,
        ...(err.code === "VALIDATION" && err.details
          ? { fieldErrors: err.details }
          : {}),
      },
    };
  }

  logger.error("Unhandled server action error", {
    route,
    code: "INTERNAL",
    err,
  });

  return {
    ok: false,
    error: {
      code: "INTERNAL",
      message: "Something went wrong.",
    },
  };
}
