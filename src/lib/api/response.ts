import { NextResponse } from "next/server";
import { logger } from "@/lib/logging/logger";

export type ErrorCode =
  | "VALIDATION"
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "INTERNAL"
  | "UNAVAILABLE";

export class AppError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: ErrorCode,
    message: string,
    public readonly details?: Record<string, string[] | undefined>,
    public readonly headers?: Record<string, string>,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export type ApiOkInit = {
  status?: number;
  requestId?: string;
  headers?: Record<string, string>;
  extra?: Record<string, unknown>;
};

export function apiOk<T>(data: T, init?: ApiOkInit): NextResponse {
  const response = NextResponse.json(
    { data, ...init?.extra },
    { status: init?.status ?? 200 },
  );

  if (init?.requestId) {
    response.headers.set("x-request-id", init.requestId);
  }
  if (init?.headers) {
    for (const [key, value] of Object.entries(init.headers)) {
      response.headers.set(key, value);
    }
  }

  return response;
}

export function apiError(err: unknown, requestId: string, route?: string): NextResponse {
  const known = err instanceof AppError;
  if (!known) {
    logger.error("Unhandled API error", { requestId, route, code: "INTERNAL", err });
  }

  const body = known
    ? {
        error: {
          code: err.code,
          message: err.message,
          ...(err.code === "VALIDATION" && err.details ? { details: err.details } : {}),
        },
      }
    : {
        error: {
          code: "INTERNAL" as const,
          message: "Something went wrong.",
        },
      };

  const response = NextResponse.json(body, { status: known ? err.status : 500 });
  response.headers.set("x-request-id", requestId);

  if (known && err.headers) {
    for (const [key, value] of Object.entries(err.headers)) {
      response.headers.set(key, value);
    }
  }

  return response;
}
