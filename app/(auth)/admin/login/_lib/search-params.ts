import { z } from "zod";

export const loginSearchParamsSchema = z.object({
  from: z.string().optional(),
});

export function parseLoginSearchParams(
  raw: Record<string, string | string[] | undefined>,
): { fromAdmin: boolean } {
  const firstFrom = Array.isArray(raw.from) ? raw.from[0] : raw.from;
  return {
    fromAdmin: firstFrom === "admin",
  };
}
