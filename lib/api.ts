import { NextResponse } from "next/server";
import { z, type ZodType } from "zod";

export type ApiErrorCode =
  | "VALIDATION"
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "INTERNAL";

const STATUS_MAP: Record<ApiErrorCode, number> = {
  VALIDATION: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  RATE_LIMITED: 429,
  INTERNAL: 500,
};

export function apiError(
  code: ApiErrorCode,
  message: string,
  headers?: Record<string, string>,
) {
  return NextResponse.json(
    { error: { code, message } },
    {
      status: STATUS_MAP[code],
      headers: {
        "x-request-id": headers?.["x-request-id"] ?? crypto.randomUUID(),
        ...headers,
      },
    },
  );
}

export function jsonOk<T>(
  data: T,
  status = 200,
  headers?: Record<string, string>,
) {
  return NextResponse.json(data, {
    status,
    headers: {
      "x-request-id": headers?.["x-request-id"] ?? crypto.randomUUID(),
      ...headers,
    },
  });
}

export async function parseBody<T>(
  req: Request,
  schema: ZodType<T>,
): Promise<{ data: T } | { response: NextResponse }> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return {
      response: apiError("VALIDATION", "Request body must be valid JSON."),
    };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      response: apiError("VALIDATION", z.prettifyError(parsed.error)),
    };
  }

  return { data: parsed.data };
}

export function parseQuery<T>(
  url: string,
  schema: ZodType<T>,
): { data: T } | { response: NextResponse } {
  const searchParams = new URL(url).searchParams;
  const raw = Object.fromEntries(searchParams.entries());
  const parsed = schema.safeParse(raw);

  if (!parsed.success) {
    return {
      response: apiError("VALIDATION", z.prettifyError(parsed.error)),
    };
  }

  return { data: parsed.data };
}
