import type { NextRequest } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/auth";
import { ensureDefaultAdminUser } from "@/lib/admin-bootstrap";
import { prisma } from "@/lib/prisma";

const handler = toNextJsHandler(auth);

export const GET = handler.GET;

export async function POST(request: NextRequest) {
  if (request.nextUrl.pathname.endsWith("/sign-in/email")) {
    await ensureDefaultAdminUser(prisma);
  }

  return handler.POST(request);
}
