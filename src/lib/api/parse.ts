import { z } from "zod";
import { AppError } from "@/lib/api/response";

function validateWithSchema<T extends z.ZodType>(
  schema: T,
  input: unknown,
  label: string,
): z.infer<T> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new AppError(
      400,
      "VALIDATION",
      `Invalid ${label}.`,
      z.flattenError(result.error).fieldErrors as Record<string, string[] | undefined>,
    );
  }
  return result.data;
}

export async function parseBody<T extends z.ZodType>(
  req: Request,
  schema: T,
): Promise<z.infer<T>> {
  const rawBody: unknown = await req.json().catch(() => null);
  return validateWithSchema(schema, rawBody, "request body");
}

export function parseQuery<T extends z.ZodType>(
  req: Request,
  schema: T,
): z.infer<T> {
  const queryObject = Object.fromEntries(new URL(req.url).searchParams.entries());
  return validateWithSchema(schema, queryObject, "query");
}

export function parseParams<T extends z.ZodType>(
  params: unknown,
  schema: T,
): z.infer<T> {
  return validateWithSchema(schema, params, "route parameters");
}
