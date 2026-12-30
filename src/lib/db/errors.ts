import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { AppError } from "@/lib/api/response";

export function mapDbError(err: unknown): never {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      throw new AppError(409, "CONFLICT", "That value is already in use.");
    }
    if (err.code === "P2025") {
      throw new AppError(404, "NOT_FOUND", "Not found.");
    }
    if (err.code === "P2003") {
      throw new AppError(409, "CONFLICT", "A related record is missing or in use.");
    }
  }
  throw err;
}
