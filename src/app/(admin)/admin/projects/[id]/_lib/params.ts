import { notFound } from "next/navigation";
import { z } from "zod";
import { LIMITS } from "@/constants/limits";

const adminProjectIdSchema = z.string().trim().min(1).max(LIMITS.idMaxLength);

export function parseAdminProjectIdParam(raw: { id?: string }): string {
  const parsed = adminProjectIdSchema.safeParse(raw.id);
  if (!parsed.success) {
    notFound();
  }
  return parsed.data;
}
